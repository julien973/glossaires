local TAG = "[CenteredExplorationCamera] "

-- Keep a subtle shoulder bias instead of forcing the character onto the
-- mathematical center line. Vanilla is approximately 110 on these modes.
local CENTERED_OFFSET_Y = 15.0

-- Additive exploration-camera adjustments.
-- More-negative X moves the camera farther back.
-- Positive Z raises the camera.
local CAMERA_DISTANCE_DELTA_X = -180.0
local CAMERA_HEIGHT_DELTA_Z = 30.0

local CAMERA_CLASSES = {
    "BP_CameraMode_Base_C",
    "BP_CameraMode_Base_LongRange_C",
    "BP_CameraMode_Base_CloseRange_C",
    "BP_CameraMode_Sprint_C",
    "BP_CameraMode_Sprint_VampiricFastTraversal_C",
}

local CAMERA_CLASS_SET = {}
for _, class_name in ipairs(CAMERA_CLASSES) do
    CAMERA_CLASS_SET[class_name] = true
end

local logged_stack_classes = {}
local prepared_default_classes = {}

-- Preserve the original X/Z values for each camera class and offset entry so
-- repeated transition/creation passes always resolve to the same final
-- position instead of stacking the distance/height deltas.
local original_offsets = {}

local function log(message)
    print(TAG .. tostring(message) .. "\n")
end

local function safe_call(label, callback)
    local ok, value = pcall(callback)
    if ok then
        return value
    end
    log(label .. " failed: " .. tostring(value))
    return nil
end

local function unwrap(value)
    if type(value) ~= "userdata" then
        return value
    end

    local result = nil
    local ok = pcall(function()
        result = value:get()
    end)

    return ok and result or value
end

local function class_name_of(mode)
    return safe_call("Class-name read", function()
        return mode:GetClass():GetFName():ToString()
    end)
end

local function array_count(array)
    local count = safe_call("Array count", function()
        return array:GetArrayNum()
    end)

    if type(count) == "number" then
        return count
    end

    count = safe_call("Array length", function()
        return #array
    end)

    return type(count) == "number" and count or 0
end

local function zero_rich_curve(rich_curve)
    if rich_curve == nil then
        return false
    end

    local changed = false

    local default_value = safe_call("Curve default read", function()
        return rich_curve.DefaultValue
    end)

    if default_value ~= nil and default_value ~= 0.0 then
        if safe_call("Curve default update", function()
            rich_curve.DefaultValue = 0.0
            return true
        end) then
            changed = true
        end
    end

    local keys = safe_call("Curve keys read", function()
        return rich_curve.Keys
    end)

    if keys ~= nil then
        for index = 1, array_count(keys) do
            safe_call("Curve key update", function()
                local key = unwrap(keys[index])
                if key ~= nil then
                    if key.Value ~= 0.0 or key.ArriveTangent ~= 0.0 or key.LeaveTangent ~= 0.0 then
                        key.Value = 0.0
                        key.ArriveTangent = 0.0
                        key.LeaveTangent = 0.0
                        changed = true
                    end
                end
            end)
        end
    end

    return changed
end

local function zero_runtime_curve(runtime_curve)
    if runtime_curve == nil then
        return false
    end

    local changed = false
    local editor_curve = safe_call("Embedded curve read", function()
        return runtime_curve.EditorCurveData
    end)

    if editor_curve ~= nil and zero_rich_curve(editor_curve) then
        changed = true
        safe_call("Embedded curve write", function()
            runtime_curve.EditorCurveData = editor_curve
        end)
    end

    -- Detach any external curve rather than editing its shared asset, which
    -- could otherwise affect camera modes outside this mod's scope.
    local external_curve = safe_call("External curve read", function()
        return runtime_curve.ExternalCurve
    end)

    if external_curve ~= nil then
        if safe_call("External curve detach", function()
            runtime_curve.ExternalCurve = nil
            return true
        end) then
            changed = true
        end
    end

    return changed
end

local function center_mode(mode)
    if mode == nil or not mode:IsValid() then
        return false
    end

    local class_name = class_name_of(mode)
    if class_name == nil or not CAMERA_CLASS_SET[class_name] then
        return false
    end

    local offsets = safe_call("CameraOffsets read", function()
        return mode.CameraOffsets
    end)
    if offsets == nil then
        return false
    end

    local touched = 0
    local offset_index = 0

    safe_call("CameraOffsets update", function()
        offsets:ForEach(function(_, value_param)
            offset_index = offset_index + 1

            local offset = unwrap(value_param)
            if offset == nil then
                return
            end

            local target = offset.TargetOffset
            local offset_changed = false

            if target ~= nil then
                original_offsets[class_name] = original_offsets[class_name] or {}

                if original_offsets[class_name][offset_index] == nil then
                    original_offsets[class_name][offset_index] = {
                        X = target.X,
                        Z = target.Z
                    }

                    log(string.format(
                        "Captured %s offset %d: X=%.1f Y=%.1f Z=%.1f",
                        class_name,
                        offset_index,
                        target.X,
                        target.Y,
                        target.Z
                    ))
                end

                local original = original_offsets[class_name][offset_index]
                local desired_x = original.X + CAMERA_DISTANCE_DELTA_X
                local desired_y = CENTERED_OFFSET_Y
                local desired_z = original.Z + CAMERA_HEIGHT_DELTA_Z

                if target.X ~= desired_x
                    or target.Y ~= desired_y
                    or target.Z ~= desired_z then
                    target.X = desired_x
                    target.Y = desired_y
                    target.Z = desired_z
                    offset.TargetOffset = target
                    offset_changed = true
                end
            end

            local dynamic_y = offset.TargetOffsetY
            if dynamic_y ~= nil then
                if zero_runtime_curve(dynamic_y) then
                    offset.TargetOffsetY = dynamic_y
                    offset_changed = true
                end
            end

            if offset_changed then
                touched = touched + 1
            end
        end)
    end)

    if touched > 0 then
        log(string.format(
            "Adjusted %s (offset entries=%d, Y=%.1f, X delta=%.1f, Z delta=%.1f)",
            class_name,
            touched,
            CENTERED_OFFSET_Y,
            CAMERA_DISTANCE_DELTA_X,
            CAMERA_HEIGHT_DELTA_Z
        ))
        return true
    end

    return false
end

local function prepare_exploration_defaults(component)
    if component == nil or not component:IsValid() then
        return
    end

    local exploration_modes = safe_call("ExplorationCameraModes read", function()
        return component.ExplorationCameraModes
    end)
    if exploration_modes == nil then
        return
    end

    for index = 1, array_count(exploration_modes) do
        safe_call("Exploration camera default preparation", function()
            local mode_class = unwrap(exploration_modes[index])
            if mode_class == nil or not mode_class:IsValid() then
                return
            end

            local class_name = mode_class:GetFName():ToString()
            if not CAMERA_CLASS_SET[class_name] or prepared_default_classes[class_name] then
                return
            end

            local default_mode = mode_class:GetCDO()
            if default_mode ~= nil and center_mode(default_mode) then
                prepared_default_classes[class_name] = true
                log("Prepared exploration distance default: " .. class_name)
            end
        end)
    end
end

local function patch_active_camera_stack(reason)
    ExecuteInGameThread(function()
        local components = safe_call("Camera component search", function()
            return FindAllOf("RebelCameraComponent")
        end)
        if components == nil then
            return
        end

        local patched = 0
        for _, component in pairs(components) do
            if component:IsValid() then
                prepare_exploration_defaults(component)

                local stack = safe_call("Camera stack read", function()
                    return component.CameraModeStack
                end)

                if stack ~= nil then
                    for index = 1, array_count(stack) do
                        local entry = safe_call("Camera stack entry read", function()
                            return unwrap(stack[index])
                        end)
                        local mode = entry and unwrap(entry.CameraMode) or nil

                        if mode ~= nil and mode:IsValid() then
                            local class_name = class_name_of(mode)
                            if class_name ~= nil and not logged_stack_classes[class_name] then
                                logged_stack_classes[class_name] = true
                                log("Observed active camera class: " .. class_name)
                            end

                            if center_mode(mode) then
                                patched = patched + 1
                            end
                        end
                    end
                end
            end
        end

        if patched > 0 then
            log(string.format("%s (modes patched=%d)", tostring(reason), patched))
        end
    end)
end

local function patch_after_transition(reason)
    ExecuteWithDelay(10, function()
        patch_active_camera_stack(reason)
    end)
end

local function register_transition_hook(path, label)
    local ok, error_message = pcall(function()
        RegisterHook(path, function(context_param)
            prepare_exploration_defaults(unwrap(context_param))
        end, function()
            patch_after_transition(label)
        end)
    end)

    if ok then
        log(label .. " hook registered.")
    else
        log(label .. " hook unavailable: " .. tostring(error_message))
    end
end

local push_hook_ok, push_hook_error = pcall(function()
    RegisterHook(
        "/Script/RebelCamera.RebelCameraComponent:PushCameraMode",
        function(_, mode_class_param)
            local mode_class = unwrap(mode_class_param)
            if mode_class == nil or not mode_class:IsValid() then
                return
            end

            local class_name = safe_call("Pushed class-name read", function()
                return mode_class:GetFName():ToString()
            end)

            if class_name == nil or not CAMERA_CLASS_SET[class_name] then
                return
            end

            -- Camera mode defaults persist for the session. Rewriting the same
            -- rich curves on every sprint transition can cause a visible hitch.
            if prepared_default_classes[class_name] then
                return
            end

            local default_mode = safe_call("Camera class default read", function()
                return mode_class:GetCDO()
            end)

            if default_mode ~= nil and center_mode(default_mode) then
                prepared_default_classes[class_name] = true
                log("Prepared camera defaults before push: " .. class_name)
            end
        end
    )
end)

if push_hook_ok then
    log("PushCameraMode preparation hook registered.")
else
    log("PushCameraMode hook unavailable: " .. tostring(push_hook_error))
end

local notify_ok, notify_error = pcall(function()
    NotifyOnNewObject("/Script/RebelCamera.RebelCameraModeTPP", function(mode)
        local class_name = class_name_of(mode)
        -- Only base exploration modes receive delayed
        -- creation updates. Sprint/Haste use one-time default preparation.
        if class_name ~= "BP_CameraMode_Base_C"
            and class_name ~= "BP_CameraMode_Base_LongRange_C"
            and class_name ~= "BP_CameraMode_Base_CloseRange_C" then
            return
        end

        -- Camera values can be populated shortly after construction. These
        -- targeted passes touch only the new mode and do not create polling.
        for _, delay_ms in ipairs({ 50, 350 }) do
            ExecuteWithDelay(delay_ms, function()
                ExecuteInGameThread(function()
                    if mode ~= nil and mode:IsValid() and center_mode(mode) then
                        log(string.format("Centered newly created %s after %d ms", class_name, delay_ms))
                    end
                end)
            end)
        end
    end)
end)

if notify_ok then
    log("Exploration camera creation listener registered.")
else
    log("Exploration camera creation listener unavailable: " .. tostring(notify_error))
end

register_transition_hook(
    "/Script/RebelCamera.RebelCameraComponent:PushCameraModeFromSelector",
    "PushCameraModeFromSelector"
)

register_transition_hook(
    "/Script/RebelCamera.RebelCameraComponent:PushDefaultExplorationCameraMode",
    "PushDefaultExplorationCameraMode"
)

-- A single fallback pass handles saves where the exploration camera was
-- already active before these transition hooks became available.
ExecuteWithDelay(60000, function()
    patch_active_camera_stack("One-time startup fallback")
end)

log("v1.0.3 loaded. Sprint modes use one-time default preparation without repeated stack scans.")
