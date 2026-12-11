local K = {}

K.LOG_TAG = "[FocusCustomizer] "

local function log(text)
    print(K.LOG_TAG .. text .. "\n")
end

K.SCRIPT_DIR = (function()
    local source = tostring((debug.getinfo(1, "S") or {}).source or ""):gsub("^@", "")
    return source:match("^(.*[/\\])") or ""
end)()

K.CONFIG_PATH = K.SCRIPT_DIR .. "../config.ini"

K.CAMERA_MODE_CDO = "/Game/_Dawnwalker/Player/Camera/Modes/BP_CameraMode_FocusMode.Default__BP_CameraMode_FocusMode_C"
K.CAMERA_MODE_CLASS = "BP_CameraMode_FocusMode_C"
K.FOCUS_COLLECTION = "/Game/_Dawnwalker/Player/PostProcessing/FocusHighlight/MPC_FocusMode.MPC_FocusMode"
K.MATERIAL_LIBRARY = "/Script/Engine.Default__KismetMaterialLibrary"
K.TICK_MS = 100
K.CONFIG_TICKS = 20
K.RANGE_TICKS = 300
K.CINEMATIC_START_HOOK = "/Script/Dawnwalker.DawnwalkerPlayerCharacter:CallOnCinematicModeStarted"
K.CINEMATIC_END_HOOK = "/Script/Dawnwalker.DawnwalkerPlayerCharacter:CallOnCinematicModeEnded"
K.FOCUS_HOOK = "/Script/Dawnwalker.DawnwalkerPlayerCharacter:CallOnFocusModeStarted"
K.HOOK_ATTEMPTS = 5
K.PAWN_SEARCH_TICKS = 20
K.HIGHLIGHT_COMPONENT = "Focus Highlight Post Process"
K.HIGHLIGHT_MATERIAL_PREFIX = "SaigofuFocusHighlight"
K.NPC_CLASS_KEYWORD = "nonplayercharacter"
K.LOOT_CLASS_KEYWORD = "loot"
K.REGULAR_STENCIL = 225
K.NPC_RECHECK_TICKS = 10
K.NPC_REFRESH_TICKS = 20
K.NPC_REFRESH_DISTANCE = 1500
K.LOOTABLE_CLASS = "/Script/DogwoodWorld.LootableComponent"
K.HIGHLIGHT_RETRY_TICKS = 10
K.HIGHLIGHT_HOLD_TICKS = {
    [1] = 10,
    [2] = 300,
    [3] = 600,
    [4] = 3000,
    [5] = math.huge,
}
K.PRIMITIVE_CLASS = "/Script/Engine.PrimitiveComponent"

K.WHITE_HIGHLIGHT = { R = 1.0, G = 1.0, B = 1.0, A = 1.0 }

K.HIGHLIGHT_COLORS = {
    [1] = { R = 0.05, G = 0.35, B = 1.6, A = 1.0 },
    [2] = { R = 0.0, G = 1.1, B = 1.5, A = 1.0 },
    [3] = { R = 0.2, G = 1.4, B = 0.25, A = 1.0 },
    [4] = { R = 1.6, G = 0.5, B = 0.0, A = 1.0 },
    [5] = { R = 0.9, G = 0.15, B = 1.6, A = 1.0 },
    [6] = { R = 1.6, G = 0.3, B = 0.8, A = 1.0 },
    [7] = { R = 1.6, G = 0.05, B = 0.05, A = 1.0 },
}

K.DEFAULTS = {
    Enabled = 1,
    RemoveGrayscale = 1,
    CustomCamera = 1,
    FieldOfView = 90,
    OffsetX = -250,
    OffsetY = 30,
    OffsetZ = -20,
    BlendOutTime = 0.4,
    CustomRanges = 1,
    DetectionRange = 120,
    SmellRange = 60,
    HighlightColor = 0,
    HighlightIntensity = 100,
    HideNpcHighlight = 0,
    HighlightsAfterFocus = 0,
    ClearHighlightsInCombat = 0,
    AlwaysLoot = 0,
    AlwaysHarvestables = 0,
    AlwaysInteractables = 0,
    AlwaysHideEnemies = 0,
    AlwaysRange = 30,
}

local cfg = {}
for key, value in pairs(K.DEFAULTS) do cfg[key] = value end

local function isValid(object)
    return object ~= nil and object:IsValid()
end

local function readParam(value)
    return value:get()
end

local function unwrap(value)
    if type(value) == "userdata" then
        local ok, result = pcall(readParam, value)
        if ok then return result end
    end
    return value
end

local function toNumber(value)
    value = unwrap(value)
    if type(value) == "number" then return value end
    return tonumber(tostring(value))
end

local function nearly(a, b)
    return type(a) == "number" and type(b) == "number" and math.abs(a - b) < 0.01
end

local function isOn(key)
    return cfg.Enabled == 1 and cfg[key] == 1
end

local function alwaysOnEnabled()
    return isOn("AlwaysLoot") or isOn("AlwaysHarvestables") or isOn("AlwaysInteractables")
end

local function parseConfig(text)
    local fresh = {}
    for key, value in pairs(K.DEFAULTS) do fresh[key] = value end
    for line in text:gmatch("[^\r\n]+") do
        local key, value = line:match("^%s*([%w_]+)%s*=%s*([^%s;#]+)")
        local number = value and tonumber(value)
        if key and number and K.DEFAULTS[key] ~= nil then fresh[key] = number end
    end
    return fresh
end

local function readConfigText()
    local file = io.open(K.CONFIG_PATH, "rb")
    if not file then return nil end
    local text = file:read("a")
    file:close()
    return text
end

K.COLOR_FADE = FName("ColorFade")
K.DEFAULT_HIGHLIGHT_COLOR = FName("DefaultHighlightColor")
K.BLOOD_COLOR = FName("BloodColor")
K.HIDDEN_ENEMY_COLOR = { R = 0.0, G = 0.0, B = 0.0, A = 0.0 }
K.HIGHLIGHT_MATERIAL_NAME = FName(K.HIGHLIGHT_MATERIAL_PREFIX)

local materialLibrary, focusCollection = nil, nil
local gameEngine, controllerRef, pawnRef, pawnAddress = nil, nil, nil, nil
local engineSearchWait = 0
local pawnSource = nil
local pawnSettleUntil = 0
K.PAWN_SETTLE_SECONDS = 2
local attributeSet, attributeSetPawn = nil, nil
local originalFadeSpeed = nil
local speedHeld = false
local wasInFocus = false
local pawnSearchWait = 0
local highlightMaterialRef, highlightOriginalRef, highlightOriginalColor = nil, nil, nil
local appliedHighlightColor = nil
local highlightShared = false
local enemyHidden, enemyOriginalColor = false, nil
local npcHiddenThisSession = false
local npcRestorePending = false
local trackedNpcs = {}
local trackOrigin = nil
local trackTicks = 0
local cinematicActive = false
local npcClassName = nil
local lootClass = nil
local primitiveClass = nil
local holdTicks = 0
local holdClears = false
local holdWasMax = false
K.RANGE_RESET_TICKS = 10
local holdFocusRange
local combatPaused
local highlightPrepared = false
local alwaysRescan = false
local alwaysActive = false
local alwaysOwnsFocus = false
local focusAbility = nil
local focusAbilityWait = 0
local focusAbilityMisses = 0
local ticks = 0

local function resolveMaterialAssets()
    if not isValid(materialLibrary) then
        local ok, object = pcall(StaticFindObject, K.MATERIAL_LIBRARY)
        materialLibrary = ok and isValid(object) and object or nil
    end
    if not isValid(focusCollection) then
        local ok, object = pcall(StaticFindObject, K.FOCUS_COLLECTION)
        focusCollection = ok and isValid(object) and object or nil
    end
    return materialLibrary ~= nil and focusCollection ~= nil
end

local function readPawn(controller)
    return controller.Pawn
end

local function readAddress(object)
    return object:GetAddress()
end

local function readFullName(object)
    return object:GetFullName()
end

local function objectName(object)
    return object:GetFName():ToString()
end

local function classNameLower(object)
    return object:GetClass():GetFName():ToString():lower()
end

local function makeRef(object)
    if not isValid(object) then return nil end
    local okName, name = pcall(readFullName, object)
    local path = okName and name and name:match("^%S+%s+(.+)$")
    if not path then return nil end
    local okAddress, address = pcall(readAddress, object)
    if not okAddress or not address then return nil end
    return { path = path, address = address }
end

local function resolveRef(ref)
    if not ref then return nil end
    local ok, object = pcall(StaticFindObject, ref.path)
    if not ok or not isValid(object) then return nil end
    local okAddress, address = pcall(readAddress, object)
    if not okAddress or address ~= ref.address then return nil end
    return object
end

local function forgetHighlightMaterial()
    highlightMaterialRef, highlightOriginalRef, highlightOriginalColor = nil, nil, nil
    appliedHighlightColor = nil
    highlightShared = false
    enemyHidden, enemyOriginalColor = false, nil
end

local function readBloodColor(material)
    local color = material:GetVectorParameterValue(K.BLOOD_COLOR)
    return { R = color.R, G = color.G, B = color.B, A = color.A }
end

local function writeBloodColor(material, color)
    material:SetVectorParameterValue(K.BLOOD_COLOR, color)
end

local function restoreEnemyHighlight()
    if not enemyHidden then return end
    enemyHidden = false
    local material = resolveRef(highlightMaterialRef)
    if material and enemyOriginalColor then pcall(writeBloodColor, material, enemyOriginalColor) end
end

local function syncEnemyHighlight()
    if not (alwaysOwnsFocus and not wasInFocus and isOn("AlwaysHideEnemies")) then
        restoreEnemyHighlight()
        return
    end
    if enemyHidden then return end
    local material = resolveRef(highlightMaterialRef)
    if not material then return end
    if not enemyOriginalColor then
        local ok, color = pcall(readBloodColor, material)
        if not ok then return end
        enemyOriginalColor = color
    end
    if pcall(writeBloodColor, material, K.HIDDEN_ENEMY_COLOR) then enemyHidden = true end
end

local function readEnginePawn(engine)
    local player = unwrap(engine.GameViewport.World.OwningGameInstance.LocalPlayers[1])
    return player.PlayerController.Pawn
end

local function readViewport(engine)
    return engine.GameViewport
end

local function findGameEngine()
    local ok, engines = pcall(FindAllOf, "GameEngine")
    if not ok or not engines then return nil end
    for _, engine in ipairs(engines) do
        local okViewport, viewport = pcall(readViewport, engine)
        if okViewport and isValid(viewport) then return engine end
    end
    return nil
end

local function fallbackPawn()
    local pawn = resolveRef(pawnRef)
    if pawn and pawnSearchWait > 0 then
        pawnSearchWait = pawnSearchWait - 1
        return pawn
    end
    pawnSearchWait = K.PAWN_SEARCH_TICKS
    local controller = resolveRef(controllerRef)
    if not controller then
        local ok, found = pcall(FindFirstOf, "PlayerController")
        controller = ok and isValid(found) and found or nil
        controllerRef = controller and makeRef(controller) or nil
    end
    local fresh = nil
    if controller then
        local ok, found = pcall(readPawn, controller)
        if ok and isValid(found) then fresh = found end
    end
    pawnRef = fresh and makeRef(fresh) or nil
    return fresh
end

local function resolvePawn()
    if not gameEngine then
        if engineSearchWait > 0 then
            engineSearchWait = engineSearchWait - 1
        else
            engineSearchWait = K.PAWN_SEARCH_TICKS
            gameEngine = findGameEngine()
        end
    end
    local fresh = nil
    local ok, found = false, nil
    if gameEngine then ok, found = pcall(readEnginePawn, gameEngine) end
    local source = ok and "engine" or "fallback"
    if ok then
        fresh = isValid(found) and found or nil
    else
        fresh = fallbackPawn()
    end
    if fresh and source ~= pawnSource then
        pawnSource = source
        log("Player found through the " .. source)
    end
    local freshAddress = nil
    if fresh then
        local ok, address = pcall(readAddress, fresh)
        freshAddress = ok and address or nil
    end
    if freshAddress ~= pawnAddress then
        speedHeld = false
        wasInFocus = false
        forgetHighlightMaterial()
        highlightPrepared = false
        holdWasMax = false
        holdClears = true
        holdTicks = K.RANGE_RESET_TICKS
        attributeSet = nil
        focusAbility = nil
        alwaysOwnsFocus = false
        trackedNpcs = {}
        cinematicActive = false
        pawnAddress = freshAddress
        pawnSettleUntil = os.time() + K.PAWN_SETTLE_SECONDS
    end
    if os.time() < pawnSettleUntil then return nil end
    return fresh
end

K.ABILITY_SYSTEM_CLASS = "/Script/GameplayAbilities.AbilitySystemComponent"
K.FOCUS_ABILITY_KEYWORD = "focus"
local abilitySystemClass = nil

local function readInFocus(pawn)
    return pawn.bIsInFocusMode == true
end

local function readAbilitySystem(actor)
    return actor:GetComponentByClass(abilitySystemClass)
end

local function readPlayerState(pawn)
    return pawn.PlayerState
end

local function readAbilitySpecs(abilitySystem)
    return abilitySystem.ActivatableAbilities.Items
end

local function readAbilityClass(spec)
    return classNameLower(spec.Ability)
end

local function readActiveCount(focus)
    return readAbilitySpecs(focus.abilitySystem)[focus.index].ActiveCount
end

local function findFocusAbility(pawn)
    if not isValid(abilitySystemClass) then
        local ok, class = pcall(StaticFindObject, K.ABILITY_SYSTEM_CLASS)
        abilitySystemClass = ok and isValid(class) and class or nil
        if not abilitySystemClass then return nil end
    end
    local ok, abilitySystem = pcall(readAbilitySystem, pawn)
    if not ok or not isValid(abilitySystem) then
        local okState, state = pcall(readPlayerState, pawn)
        if not okState or not isValid(state) then return nil end
        ok, abilitySystem = pcall(readAbilitySystem, state)
        if not ok or not isValid(abilitySystem) then return nil end
    end
    local okSpecs, specs = pcall(readAbilitySpecs, abilitySystem)
    if not okSpecs or not specs then return nil end
    local okCount, count = pcall(function() return specs:GetArrayNum() end)
    if not okCount then return nil end
    for i = 1, count do
        local okClass, className = pcall(readAbilityClass, specs[i])
        if okClass and className:find(K.FOCUS_ABILITY_KEYWORD, 1, true) then
            local focus = { abilitySystem = abilitySystem, index = i, name = className }
            if pcall(readActiveCount, focus) then return focus end
        end
    end
    return nil
end

local function readRealFocus(pawn)
    if not alwaysOnEnabled() then
        focusAbility = nil
        local ok, inFocus = pcall(readInFocus, pawn)
        return ok and inFocus, false
    end
    if not focusAbility then
        if focusAbilityWait > 0 then
            focusAbilityWait = focusAbilityWait - 1
        else
            focusAbilityWait = K.PAWN_SEARCH_TICKS
            focusAbility = findFocusAbility(pawn)
            if focusAbility then
                focusAbilityMisses = 0
                log("Focus ability found: " .. focusAbility.name)
            else
                focusAbilityMisses = focusAbilityMisses + 1
                if focusAbilityMisses == 5 and alwaysOnEnabled() then
                    log("Focus ability not found, always on highlights are unavailable")
                end
            end
        end
    end
    if focusAbility then
        local ok, count = pcall(readActiveCount, focusAbility)
        if ok and type(count) == "number" then return count > 0, true end
        focusAbility = nil
    end
    local ok, inFocus = pcall(readInFocus, pawn)
    return ok and inFocus, false
end

local function readFadeSpeed(pawn)
    return toNumber(pawn.FocusColorFadeSpeed)
end

local function writeFullColor(pawn)
    pawn.FocusColorFadeSpeed = 0.0
    pawn.FocusColorFade = 0.0
    if resolveMaterialAssets() then
        materialLibrary:SetScalarParameterValue(pawn, focusCollection, K.COLOR_FADE, 0.0)
    end
end

local function writeFadeSpeed(pawn)
    pawn.FocusColorFadeSpeed = originalFadeSpeed
end

local function holdSpeed(pawn)
    if speedHeld then return end
    local ok, speed = pcall(readFadeSpeed, pawn)
    if ok and speed and speed > 0 then originalFadeSpeed = speed end
    speedHeld = true
end

local function isOurMaterial(object)
    if not isValid(object) then return false end
    local ok, name = pcall(objectName, object)
    return ok and name:find(K.HIGHLIGHT_MATERIAL_PREFIX, 1, true) == 1
end

local function highlightSlots(pawn)
    return pawn[K.HIGHLIGHT_COMPONENT].Settings.WeightedBlendables.Array
end

local function readColor(material)
    local color = material:GetVectorParameterValue(K.DEFAULT_HIGHLIGHT_COLOR)
    return { R = color.R, G = color.G, B = color.B, A = color.A }
end

local function installHighlightMaterial(pawn)
    local slots = highlightSlots(pawn)
    local count = slots:GetArrayNum()
    for i = 1, count do
        local current = slots[i].Object
        if isOurMaterial(current) then
            if not highlightMaterialRef then
                highlightMaterialRef = makeRef(current)
                appliedHighlightColor = nil
            end
            return current
        end
        if highlightShared and highlightMaterialRef and isValid(current) then
            local ok, address = pcall(readAddress, current)
            if ok and address == highlightMaterialRef.address then return current end
        end
    end
    for i = 1, count do
        local current = slots[i].Object
        if isValid(current) then
            local okClass, className = pcall(classNameLower, current)
            if okClass and className:find("materialinstancedynamic", 1, true) then
                local okColor, color = pcall(readColor, current)
                highlightOriginalColor = okColor and color or { R = 1.0, G = 1.0, B = 1.0, A = 1.0 }
                highlightMaterialRef = makeRef(current)
                highlightOriginalRef = nil
                highlightShared = true
                appliedHighlightColor = nil
                log("Using the game's highlight material")
                return current
            end
            local copy = materialLibrary:CreateDynamicMaterialInstance(pawn, current, K.HIGHLIGHT_MATERIAL_NAME, 0)
            if not isValid(copy) then return nil end
            highlightOriginalRef = makeRef(current)
            highlightMaterialRef = makeRef(copy)
            highlightShared = false
            appliedHighlightColor = nil
            slots[i].Object = copy
            log("Installed the highlight color material")
            return copy
        end
    end
    return nil
end

local function restoreHighlightMaterial(pawn)
    restoreEnemyHighlight()
    if highlightShared then
        local material = resolveRef(highlightMaterialRef)
        if material and highlightOriginalColor then
            material:SetVectorParameterValue(K.DEFAULT_HIGHLIGHT_COLOR, highlightOriginalColor)
        end
        return
    end
    local original = resolveRef(highlightOriginalRef)
    if not original then return end
    local slots = highlightSlots(pawn)
    for i = 1, slots:GetArrayNum() do
        if isOurMaterial(slots[i].Object) then slots[i].Object = original end
    end
end

local function writeHighlightColor(material, color)
    material:SetVectorParameterValue(K.DEFAULT_HIGHLIGHT_COLOR, color)
end

local function applyHighlightColor(pawn)
    local intensity = math.max(cfg.HighlightIntensity, 0) / 100
    local base = cfg.Enabled == 1 and (K.HIGHLIGHT_COLORS[cfg.HighlightColor] or (intensity ~= 1 and K.WHITE_HIGHLIGHT)) or nil
    local color = base and { R = base.R * intensity, G = base.G * intensity, B = base.B * intensity, A = base.A }
    if not base and cfg.Enabled == 1 and isOn("AlwaysHideEnemies") and alwaysOnEnabled() then base = K.WHITE_HIGHLIGHT end
    local wanted = base and (cfg.HighlightColor .. ":" .. cfg.HighlightIntensity) or nil
    if not color then
        if highlightMaterialRef or highlightOriginalRef then
            pcall(restoreHighlightMaterial, pawn)
            forgetHighlightMaterial()
        end
        return true
    end
    if not resolveMaterialAssets() then return false end
    local ok, material = pcall(installHighlightMaterial, pawn)
    if not ok or not material then return false end
    if appliedHighlightColor == wanted then return true end
    if not pcall(writeHighlightColor, material, color) then return false end
    appliedHighlightColor = wanted
    return true
end

local function readOwner(component)
    return component:GetOwner()
end

local function readLocation(object)
    return object:K2_GetComponentLocation()
end

local function readActorLocation(pawn)
    return pawn:K2_GetActorLocation()
end

local function readComponents(actor, class)
    return actor:K2_GetComponentsByClass(class)
end

local function disableCustomDepth(primitive)
    primitive:SetRenderCustomDepth(false)
end

local function enableCustomDepth(primitive)
    primitive:SetRenderCustomDepth(true)
end

K.UNSAFE_OBJECT_FLAGS = 0x10 | 0x20 | 0x400 | 0x1000 | 0x8000 | 0x10000

local function hasUnsafeFlags(object)
    return object:HasAnyFlags(K.UNSAFE_OBJECT_FLAGS)
end

local function isLiveComponent(component)
    local ok, unsafe = pcall(hasUnsafeFlags, component)
    if ok and type(unsafe) == "boolean" then return not unsafe end
    local okName, name = pcall(readFullName, component)
    if not okName or not name then return false end
    return name:find(":PersistentLevel.", 1, true) ~= nil and name:find("Default__", 1, true) == nil
end

local function withinRange(component, origin, range)
    local ok, location = pcall(readLocation, component)
    if not ok or not location then return false end
    local dx, dy, dz = location.X - origin.X, location.Y - origin.Y, location.Z - origin.Z
    return dx * dx + dy * dy + dz * dz <= range * range
end

local function readMesh(actor)
    return actor.Mesh
end

local function readDepth(primitive)
    return primitive.bRenderCustomDepth == true
end

local function readStencilValue(primitive)
    return primitive.CustomDepthStencilValue
end

K.BONE_NONE = FName("None")

local function readActive(component)
    return component:IsActive() == true
end

local function readSimulating(mesh)
    return mesh:IsSimulatingPhysics(K.BONE_NONE) == true
end

local function readStencil(primitive)
    return primitive.bRenderCustomDepth == true and primitive.CustomDepthStencilValue == K.REGULAR_STENCIL
end

local function isWhiteHighlighted(primitive)
    local ok, highlighted = pcall(readStencil, primitive)
    return ok and highlighted
end

local function hidePrimitive(primitive)
    if isValid(primitive) and isWhiteHighlighted(primitive) and pcall(disableCustomDepth, primitive) then
        npcHiddenThisSession = true
    end
end

local function isDeadNpc(npc)
    for _, component in ipairs(npc.lootComponents) do
        if isValid(component) then
            local ok, active = pcall(readActive, component)
            if ok and active then return true end
        end
    end
    local ok, simulating = pcall(readSimulating, npc.mesh)
    return ok and simulating
end

local function componentsOf(actor, class)
    local result = {}
    local ok, found = pcall(readComponents, actor, class)
    if not ok or not found then return result end
    if type(found) == "table" then
        for _, entry in ipairs(found) do
            local component = unwrap(entry)
            if isValid(component) then result[#result + 1] = component end
        end
        return result
    end
    local okCount, count = pcall(function() return found:GetArrayNum() end)
    if not okCount then return result end
    for i = 1, count do
        local component = unwrap(found[i])
        if isValid(component) then result[#result + 1] = component end
    end
    return result
end


local function showActor(actor)
    for _, primitive in ipairs(componentsOf(actor, primitiveClass)) do
        local okDepth, depth = pcall(readDepth, primitive)
        if okDepth and not depth then pcall(enableCustomDepth, primitive) end
    end
end

local function showNpc(npc)
    showActor(npc.actor)
    npc.dead = true
end

local function watchWhitePrimitives(npc)
    npc.watched = {}
    for _, primitive in ipairs(componentsOf(npc.actor, primitiveClass)) do
        local ok, stencil = pcall(readStencilValue, primitive)
        if ok and stencil == K.REGULAR_STENCIL then
            npc.watched[#npc.watched + 1] = primitive
            hidePrimitive(primitive)
        end
    end
end

local function distanceSquared(a, b)
    local dx, dy, dz = a.X - b.X, a.Y - b.Y, a.Z - b.Z
    return dx * dx + dy * dy + dz * dz
end

local function npcOwners(origin, range)
    local owners = {}
    local ok, components = pcall(FindAllOf, "FocusableComponent")
    if not ok or not components then return owners end
    for _, component in ipairs(components) do
        if isValid(component) and isLiveComponent(component) and withinRange(component, origin, range) then
            local okOwner, owner = pcall(readOwner, component)
            local okAddress, address = false, nil
            if okOwner and isValid(owner) then okAddress, address = pcall(readAddress, owner) end
            if okAddress and address then
                local entry = owners[address]
                if not entry then
                    entry = { owner = owner, components = {} }
                    owners[address] = entry
                end
                entry.components[#entry.components + 1] = component
            end
        end
    end
    return owners
end

local function readClass(object)
    return object:GetClass()
end

local function readSuper(class)
    return class:GetSuperStruct()
end

local function discoverNpcClass(actor)
    local okClass, class = pcall(readClass, actor)
    local best = nil
    while okClass and isValid(class) do
        local okName, name = pcall(objectName, class)
        if okName and name and name:lower():find(K.NPC_CLASS_KEYWORD, 1, true) then best = name end
        okClass, class = pcall(readSuper, class)
    end
    return best
end

local function newNpc(actor, lootComponents)
    local okMesh, mesh = pcall(readMesh, actor)
    if not okMesh or not isValid(mesh) then return nil end
    return { actor = actor, mesh = mesh, lootComponents = lootComponents }
end

local function discoverNearbyNpcs(origin, range)
    local npcs = {}
    for _, entry in pairs(npcOwners(origin, range)) do
        local okClass, ownerClass = pcall(classNameLower, entry.owner)
        if okClass and ownerClass:find(K.NPC_CLASS_KEYWORD, 1, true) then
            local lootComponents = {}
            for _, component in ipairs(entry.components) do
                local okName, componentClass = pcall(classNameLower, component)
                if okName and componentClass:find(K.LOOT_CLASS_KEYWORD, 1, true) then
                    lootComponents[#lootComponents + 1] = component
                end
            end
            local npc = newNpc(entry.owner, lootComponents)
            if npc then npcs[#npcs + 1] = npc end
            if not npcClassName then
                npcClassName = discoverNpcClass(entry.owner)
                if npcClassName then log("NPC class found: " .. npcClassName) end
            end
        end
    end
    return npcs
end

local function nearbyNpcs(origin, range)
    if not npcClassName then return discoverNearbyNpcs(origin, range) end
    if not isValid(lootClass) then
        local ok, class = pcall(StaticFindObject, K.LOOTABLE_CLASS)
        lootClass = ok and isValid(class) and class or nil
    end
    local npcs = {}
    local ok, found = pcall(FindAllOf, npcClassName)
    if not ok or not found then return npcs end
    for _, actor in ipairs(found) do
        if isValid(actor) and isLiveComponent(actor) then
            local okLocation, location = pcall(readActorLocation, actor)
            if okLocation and location and distanceSquared(location, origin) <= range * range then
                local npc = newNpc(actor, lootClass and componentsOf(actor, lootClass) or {})
                if npc then npcs[#npcs + 1] = npc end
            end
        end
    end
    return npcs
end

local function ensurePrimitiveClass()
    if isValid(primitiveClass) then return true end
    local ok, class = pcall(StaticFindObject, K.PRIMITIVE_CLASS)
    primitiveClass = ok and isValid(class) and class or nil
    return primitiveClass ~= nil
end

local function trackNpcs(pawn)
    trackedNpcs = {}
    trackTicks = 0
    if not ensurePrimitiveClass() then return end
    local okOrigin, origin = pcall(readActorLocation, pawn)
    if not okOrigin or not origin then return end
    trackOrigin = origin
    local range = math.max(cfg.DetectionRange, cfg.SmellRange, 40) * 100
    for _, npc in ipairs(nearbyNpcs(origin, range)) do
        if isDeadNpc(npc) then
            showNpc(npc)
        else
            watchWhitePrimitives(npc)
            trackedNpcs[#trackedNpcs + 1] = npc
        end
    end
end

local function hideNpcHighlights(recheckAll)
    for _, npc in ipairs(trackedNpcs) do
        if not npc.dead then
            if recheckAll and isDeadNpc(npc) then
                showNpc(npc)
            elseif #npc.watched > 0 then
                local okDepth, depth = pcall(readDepth, npc.watched[1])
                if recheckAll or (okDepth and depth) then
                    for _, primitive in ipairs(npc.watched) do hidePrimitive(primitive) end
                end
            elseif isValid(npc.mesh) and isWhiteHighlighted(npc.mesh) then
                watchWhitePrimitives(npc)
            end
        end
    end
end

local function restoreNearbyNpcs(pawn)
    trackedNpcs = {}
    if not ensurePrimitiveClass() then return end
    local okOrigin, origin = pcall(readActorLocation, pawn)
    if not okOrigin or not origin then return end
    local range = math.max(cfg.DetectionRange, cfg.SmellRange, 40) * 100
    for _, npc in ipairs(nearbyNpcs(origin, range)) do showActor(npc.actor) end
end

local function focusTick(pawn)
    local inFocus = readRealFocus(pawn)
    if not inFocus and (wasInFocus or (not highlightPrepared and ticks % K.HIGHLIGHT_RETRY_TICKS == 0)) then
        highlightPrepared = applyHighlightColor(pawn) == true
    end
    if inFocus and not wasInFocus then
        if isOn("HideNpcHighlight") then
            if not cinematicActive then trackNpcs(pawn) end
        elseif npcHiddenThisSession then
            restoreNearbyNpcs(pawn)
        end
    end
    if inFocus and isOn("HideNpcHighlight") and wasInFocus then
        if cinematicActive then
            trackedNpcs = {}
        else
            trackTicks = trackTicks + 1
            local okOrigin, origin = pcall(readActorLocation, pawn)
            local moved = okOrigin and origin and trackOrigin
                and distanceSquared(origin, trackOrigin) > K.NPC_REFRESH_DISTANCE * K.NPC_REFRESH_DISTANCE
            if trackTicks >= K.NPC_REFRESH_TICKS or moved then
                trackNpcs(pawn)
            elseif #trackedNpcs > 0 then
                hideNpcHighlights(ticks % K.NPC_RECHECK_TICKS == 0)
            end
        end
    elseif not inFocus then
        trackedNpcs = {}
        if npcRestorePending then
            npcRestorePending = false
            restoreNearbyNpcs(pawn)
        end
    end
    if not inFocus and wasInFocus then
        local mode = cfg.Enabled == 1 and cfg.HighlightsAfterFocus or 0
        holdTicks = K.HIGHLIGHT_HOLD_TICKS[mode] or 0
        holdClears = mode == 1
        holdWasMax = holdTicks > 0 and not holdClears
        if alwaysOnEnabled() then
            holdTicks = 0
            holdWasMax = false
        end
    end
    if inFocus then
        if holdWasMax or (alwaysActive and not wasInFocus) then
            holdWasMax = false
            holdClears = true
            holdFocusRange(pawn)
        end
        holdTicks = 0
    elseif holdTicks > 0 then
        if not holdClears and isOn("ClearHighlightsInCombat") and combatPaused(pawn) then
            holdClears = true
            holdWasMax = false
            holdTicks = K.RANGE_RESET_TICKS
        end
        holdTicks = holdTicks - 1
        holdFocusRange(pawn)
    end
    local removeGrayscale = isOn("RemoveGrayscale")
    if removeGrayscale or alwaysOwnsFocus then
        holdSpeed(pawn)
        if inFocus or wasInFocus or alwaysOwnsFocus then pcall(writeFullColor, pawn) end
    elseif speedHeld then
        if originalFadeSpeed then pcall(writeFadeSpeed, pawn) end
        speedHeld = false
    end
    wasInFocus = inFocus
end

local function applyHighlightSettings()
    highlightPrepared = false
    if cfg.Enabled ~= 1 or not K.HIGHLIGHT_HOLD_TICKS[cfg.HighlightsAfterFocus] then
        holdClears = holdWasMax
        holdWasMax = false
        holdTicks = holdClears and K.RANGE_RESET_TICKS or 0
    end
    if not isOn("HideNpcHighlight") and npcHiddenThisSession then npcRestorePending = true end
    alwaysRescan = true
end

local cameraCdo = nil
local cameraFound = false
local cameraOriginal = nil

local function readVector(vector, a, b, c)
    return { toNumber(vector[a]), toNumber(vector[b]), toNumber(vector[c]) }
end

local function writeVector(vector, a, b, c, values)
    if values[1] then vector[a] = values[1] end
    if values[2] then vector[b] = values[2] end
    if values[3] then vector[c] = values[3] end
end

local function captureCamera(object)
    local snapshot = { offsets = {}, post = {} }
    pcall(function() snapshot.blendOut = toNumber(object.BlendOutArgs.BlendTime) end)
    pcall(function()
        object.CameraOffsets:ForEach(function(_, element)
            local entry = unwrap(element)
            local record = {}
            pcall(function() record.offset = readVector(entry.TargetOffset, "X", "Y", "Z") end)
            pcall(function() record.overrideFov = entry.bOverrideFOV and true or false end)
            pcall(function() record.fov = toNumber(entry.OverriddenFieldOfView) end)
            snapshot.offsets[#snapshot.offsets + 1] = record
        end)
    end)
    pcall(function()
        local post = object.PostProcessSettings
        pcall(function() snapshot.post.saturation = readVector(post.ColorSaturation, "X", "Y", "Z") end)
        pcall(function() snapshot.post.contrast = readVector(post.ColorContrast, "X", "Y", "Z") end)
        pcall(function() snapshot.post.gain = readVector(post.ColorGain, "X", "Y", "Z") end)
        pcall(function() snapshot.post.tint = readVector(post.SceneColorTint, "R", "G", "B") end)
        pcall(function() snapshot.post.fringe = toNumber(post.SceneFringeIntensity) end)
    end)
    return snapshot
end

K.NEUTRAL = { 1.0, 1.0, 1.0 }

local function applyCameraTo(object)
    local customCamera = isOn("CustomCamera")
    local fullColor = isOn("RemoveGrayscale")

    pcall(function()
        local blend = customCamera and cfg.BlendOutTime or cameraOriginal.blendOut
        if blend then object.BlendOutArgs.BlendTime = blend end
    end)

    pcall(function()
        local index = 0
        object.CameraOffsets:ForEach(function(_, element)
            index = index + 1
            local entry = unwrap(element)
            local original = cameraOriginal.offsets[index] or {}
            if customCamera then
                pcall(function() writeVector(entry.TargetOffset, "X", "Y", "Z", { cfg.OffsetX, cfg.OffsetY, cfg.OffsetZ }) end)
                pcall(function() entry.bOverrideFOV = true end)
                pcall(function() entry.OverriddenFieldOfView = cfg.FieldOfView end)
            else
                if original.offset then pcall(function() writeVector(entry.TargetOffset, "X", "Y", "Z", original.offset) end) end
                if original.overrideFov ~= nil then pcall(function() entry.bOverrideFOV = original.overrideFov end) end
                if original.fov then pcall(function() entry.OverriddenFieldOfView = original.fov end) end
            end
        end)
    end)

    pcall(function()
        local post = object.PostProcessSettings
        local saved = cameraOriginal.post
        if fullColor then
            pcall(function() writeVector(post.ColorSaturation, "X", "Y", "Z", K.NEUTRAL) end)
            pcall(function() writeVector(post.ColorContrast, "X", "Y", "Z", K.NEUTRAL) end)
            pcall(function() writeVector(post.ColorGain, "X", "Y", "Z", K.NEUTRAL) end)
            pcall(function() writeVector(post.SceneColorTint, "R", "G", "B", K.NEUTRAL) end)
            pcall(function() post.SceneFringeIntensity = 0.0 end)
        else
            if saved.saturation then pcall(function() writeVector(post.ColorSaturation, "X", "Y", "Z", saved.saturation) end) end
            if saved.contrast then pcall(function() writeVector(post.ColorContrast, "X", "Y", "Z", saved.contrast) end) end
            if saved.gain then pcall(function() writeVector(post.ColorGain, "X", "Y", "Z", saved.gain) end) end
            if saved.tint then pcall(function() writeVector(post.SceneColorTint, "R", "G", "B", saved.tint) end) end
            if saved.fringe then pcall(function() post.SceneFringeIntensity = saved.fringe end) end
        end
    end)
end

local function refreshCamera()
    if not isValid(cameraCdo) then
        cameraCdo = nil
        cameraFound = false
        local ok, object = pcall(StaticFindObject, K.CAMERA_MODE_CDO)
        if not ok or not isValid(object) then return end
        cameraCdo = object
        cameraFound = true
        log("Focus camera mode found")
    end
    if cameraOriginal == nil then cameraOriginal = captureCamera(cameraCdo) end
    applyCameraTo(cameraCdo)
    local ok, instances = pcall(FindAllOf, K.CAMERA_MODE_CLASS)
    if ok and instances then
        for _, instance in ipairs(instances) do
            if isValid(instance) and instance ~= cameraCdo then applyCameraTo(instance) end
        end
    end
end

local attributeSearchWait = 0
local attributeSearchMisses = 0
local rangeOriginal = nil

local function readAttribute(set, name)
    local ok, value = pcall(function() return toNumber(set[name].CurrentValue) end)
    return ok and value or nil
end

local function writeAttribute(set, name, value)
    if nearly(readAttribute(set, name), value) then return end
    pcall(function()
        set[name].BaseValue = value
        set[name].CurrentValue = value
    end)
end

local function hasFocusRange(set)
    if not isValid(set) then return false end
    local range = readAttribute(set, "MaxFocusRange")
    return range ~= nil and range ~= 0
end

local function isPlayerAttributeSet(set)
    if not hasFocusRange(set) then return false end
    local name = ""
    pcall(function() name = set:GetFullName() end)
    return not (name:find("Cutscene", 1, true) or name:find("MovieScene", 1, true))
end

local function findAttributeSet()
    if attributeSet and pawnAddress and attributeSetPawn == pawnAddress and hasFocusRange(attributeSet) then
        return attributeSet
    end
    attributeSet, attributeSetPawn = nil, nil
    if attributeSearchWait > 0 then
        attributeSearchWait = attributeSearchWait - 1
        return nil
    end
    local ok, sets = pcall(FindAllOf, "PlayerAttributeSet")
    if ok and sets then
        for _, set in ipairs(sets) do
            if isPlayerAttributeSet(set) then
                attributeSet, attributeSetPawn = set, pawnAddress
                attributeSearchMisses = 0
                return set
            end
        end
    end
    attributeSearchMisses = math.min(attributeSearchMisses + 1, 5)
    attributeSearchWait = 2 ^ attributeSearchMisses
    return nil
end

local function applyRanges()
    local set = findAttributeSet()
    if not set then return end
    if rangeOriginal == nil then
        rangeOriginal = {
            detection = readAttribute(set, "MaxFocusRange"),
            smell = readAttribute(set, "MaxFocusSmellRange"),
        }
    end
    if isOn("CustomRanges") then
        writeAttribute(set, "MaxFocusRange", cfg.DetectionRange * 100)
        writeAttribute(set, "MaxFocusSmellRange", cfg.SmellRange * 100)
    else
        if rangeOriginal.detection then writeAttribute(set, "MaxFocusRange", rangeOriginal.detection) end
        if rangeOriginal.smell then writeAttribute(set, "MaxFocusSmellRange", rangeOriginal.smell) end
    end
end

K.ACTIVE_RANGE = FName("ActiveRange")

local heldRange = 0.0

local function writeActiveRange(pawn)
    pawn.FocusModeActiveRange = heldRange
    if resolveMaterialAssets() then
        materialLibrary:SetScalarParameterValue(pawn, focusCollection, K.ACTIVE_RANGE, heldRange)
    end
end

holdFocusRange = function(pawn)
    local set = findAttributeSet()
    if not set then return end
    local range = holdClears and 0.0 or readAttribute(set, "MaxFocusRange")
    if not range then return end
    heldRange = range
    writeAttribute(set, "ActiveFocusRange", range)
    pcall(writeActiveRange, pawn)
end

K.ALWAYS_SCAN_SECONDS = 30
K.ALWAYS_SCAN_DISTANCE = 2500
K.ALWAYS_BATCH = 40
K.HIGHLIGHT_TYPE_REGULAR = 1
K.HIGHLIGHT_TYPE_IMPORTANT = 2
K.FOCUS_SOURCE_LOCATION = FName("FocusSourceLocation")

local alwaysTargets = {}
local alwaysKinds = {}
local alwaysScanOrigin = nil
local alwaysScanTime = 0
local alwaysPawnAddress = nil
local alwaysReassert = false

local function readHighlightType(component)
    return toNumber(component.HighlightType) or 0
end

local function enterHighlight(component, highlightType)
    component:EnterFocus()
    component:SetHighlight(highlightType, true)
end

local function leaveHighlight(component)
    component:LeaveFocus()
end

local function writeSourceLocation(pawn, origin)
    pawn.FocusModeSourceLocation = { X = origin.X, Y = origin.Y, Z = origin.Z }
    if resolveMaterialAssets() then
        materialLibrary:SetVectorParameterValue(pawn, focusCollection, K.FOCUS_SOURCE_LOCATION, { R = origin.X, G = origin.Y, B = origin.Z, A = 0.0 })
    end
end

local function classifyFocusable(component)
    local okClass, className = pcall(classNameLower, component)
    if not okClass then return nil end
    local okType, nativeType = pcall(readHighlightType, component)
    nativeType = okType and nativeType or 0
    local regularType = nativeType > 0 and nativeType or K.HIGHLIGHT_TYPE_REGULAR
    if className:find("harvestable", 1, true) then
        return { key = "AlwaysHarvestables", highlightType = regularType }
    end
    if className:find("lootable", 1, true) or className:find("pickupable", 1, true) then
        local okOwner, owner = pcall(readOwner, component)
        local okOwnerClass, ownerClass = false, nil
        if okOwner and isValid(owner) then okOwnerClass, ownerClass = pcall(classNameLower, owner) end
        if okOwnerClass and ownerClass:find(K.NPC_CLASS_KEYWORD, 1, true) then
            local okActive, active = pcall(readActive, component)
            if not okActive or not active then return nil end
        end
        return { key = "AlwaysLoot", highlightType = regularType }
    end
    if nativeType == K.HIGHLIGHT_TYPE_IMPORTANT then
        return { key = "AlwaysInteractables", highlightType = K.HIGHLIGHT_TYPE_IMPORTANT }
    end
    return nil
end

local function releaseAlwaysTargets()
    for _, target in pairs(alwaysTargets) do
        local component = resolveRef(target.ref)
        if component then pcall(leaveHighlight, component) end
    end
    alwaysTargets = {}
    alwaysKinds = {}
    alwaysScanOrigin = nil
end

local function writeFocusMode(pawn, enabled)
    pawn.bIsInFocusMode = enabled
end

local function enableHighlightPass(pawn)
    local component = pawn[K.HIGHLIGHT_COMPONENT]
    component.bEnabled = true
    component.BlendWeight = 1.0
end

local function holdAlwaysRange(pawn, origin)
    local range = cfg.AlwaysRange * 100
    local set = findAttributeSet()
    if set then writeAttribute(set, "ActiveFocusRange", range) end
    heldRange = range
    pcall(writeFocusMode, pawn, true)
    pcall(writeActiveRange, pawn)
    pcall(writeSourceLocation, pawn, origin)
end

K.COMBAT_MODE_NONE = 0
local combatSubsystemRef = nil
local combatSearchWait = 0
local inCombat = false

local function readCombatMode(pawn)
    return pawn.CombatComponent.CurrentCombatMode
end

local function readInCombat(subsystem)
    return subsystem.bIsInCombat == true
end

local function findCombatSubsystem()
    local ok, subsystems = pcall(FindAllOf, "CombatSubsystem")
    if not ok or not subsystems then return nil end
    for _, subsystem in ipairs(subsystems) do
        local okName, name = pcall(readFullName, subsystem)
        if isValid(subsystem) and okName and name and not name:find("Default__", 1, true) then
            return makeRef(subsystem)
        end
    end
    return nil
end

local function updateCombat()
    if ticks % K.PAWN_SEARCH_TICKS ~= 0 then return end
    local subsystem = resolveRef(combatSubsystemRef)
    if not subsystem then
        combatSubsystemRef = nil
        inCombat = false
        if combatSearchWait > 0 then
            combatSearchWait = combatSearchWait - 1
            return
        end
        combatSearchWait = 5
        combatSubsystemRef = findCombatSubsystem()
        subsystem = resolveRef(combatSubsystemRef)
        if not subsystem then return end
    end
    local ok, value = pcall(readInCombat, subsystem)
    inCombat = ok and value
end

combatPaused = function(pawn)
    updateCombat()
    if inCombat then return true end
    local ok, mode = pcall(readCombatMode, pawn)
    return ok and type(mode) == "number" and mode ~= K.COMBAT_MODE_NONE
end

local function releaseFocusMode(pawn)
    if not alwaysOwnsFocus then return end
    alwaysOwnsFocus = false
    if pawn then pcall(writeFocusMode, pawn, false) end
    holdWasMax = false
    holdClears = true
    holdTicks = K.RANGE_RESET_TICKS
end

local function applyPendingTargets()
    local budget = K.ALWAYS_BATCH
    for address, target in pairs(alwaysTargets) do
        if budget == 0 then return end
        if not target.applied then
            local component = resolveRef(target.ref)
            if component then
                target.applied = pcall(enterHighlight, component, target.highlightType)
            else
                alwaysTargets[address] = nil
            end
            budget = budget - 1
        end
    end
end

local function scanAlwaysTargets(origin)
    alwaysScanOrigin = origin
    alwaysScanTime = os.time()
    local className = isOn("AlwaysInteractables") and "FocusableComponent" or "PickupableComponent"
    local ok, components = pcall(FindAllOf, className)
    if not ok or not components then return end
    local range = cfg.AlwaysRange * 100
    local checked, seen = {}, {}
    for _, component in ipairs(components) do
        if isValid(component) and isLiveComponent(component) and withinRange(component, origin, range) then
            local okAddress, address = pcall(readAddress, component)
            if okAddress and address then
                checked[address] = true
                local kind = alwaysKinds[address]
                if kind == nil then
                    kind = classifyFocusable(component) or false
                    alwaysKinds[address] = kind
                end
                if kind and cfg[kind.key] == 1 then
                    seen[address] = true
                    if not alwaysTargets[address] then
                        local ref = makeRef(component)
                        if ref then
                            alwaysTargets[address] = { ref = ref, highlightType = kind.highlightType, applied = false }
                        end
                    end
                end
            end
        end
    end
    for address, target in pairs(alwaysTargets) do
        if not seen[address] then
            local component = resolveRef(target.ref)
            if component then pcall(leaveHighlight, component) end
            alwaysTargets[address] = nil
        end
    end
    for address in pairs(alwaysKinds) do
        if not checked[address] then alwaysKinds[address] = nil end
    end
end

local function alwaysOnTick(pawn)
    if not alwaysOnEnabled() or not focusAbility then
        if alwaysActive then
            releaseAlwaysTargets()
            alwaysActive = false
            releaseFocusMode(pawn)
        end
        return
    end
    if not pawn then return end
    if pawnAddress ~= alwaysPawnAddress then
        releaseAlwaysTargets()
        alwaysPawnAddress = pawnAddress
    end
    alwaysActive = true
    if wasInFocus then
        alwaysOwnsFocus = false
        alwaysReassert = true
        return
    end
    if combatPaused(pawn) then
        releaseFocusMode(pawn)
        alwaysReassert = true
        return
    end
    if alwaysReassert then
        alwaysReassert = false
        for _, target in pairs(alwaysTargets) do target.applied = false end
    end
    local okOrigin, origin = pcall(readActorLocation, pawn)
    if not okOrigin or not origin then return end
    if not alwaysOwnsFocus then pcall(enableHighlightPass, pawn) end
    alwaysOwnsFocus = true
    holdTicks = 0
    holdAlwaysRange(pawn, origin)
    local stale = alwaysRescan
        or alwaysScanOrigin == nil
        or os.time() - alwaysScanTime > K.ALWAYS_SCAN_SECONDS
        or distanceSquared(origin, alwaysScanOrigin) > K.ALWAYS_SCAN_DISTANCE * K.ALWAYS_SCAN_DISTANCE
    if stale then
        alwaysRescan = false
        scanAlwaysTargets(origin)
    end
    applyPendingTargets()
end

local function applySettings()
    refreshCamera()
    applyRanges()
    applyHighlightSettings()
end

local pendingConfigText = nil
local lastConfigText = nil
local dispatchPending = false
local needConfig, needCamera, needRanges, needHook = false, false, false, false
local focusHookReady, focusHookAttempts = false, 0
local focusHookGaveUp = false
local focusSignal = false
local sessionAlive = true

local function onEnterFocus()
    focusSignal = true
end

local function onCinematicStart()
    cinematicActive = true
    trackedNpcs = {}
end

local function onCinematicEnd()
    cinematicActive = false
end

local function registerFocusHook()
    focusHookAttempts = focusHookAttempts + 1
    if pcall(RegisterHook, K.FOCUS_HOOK, onEnterFocus) then
        focusHookReady = true
        pcall(RegisterHook, K.CINEMATIC_START_HOOK, onCinematicStart)
        pcall(RegisterHook, K.CINEMATIC_END_HOOK, onCinematicEnd)
        log("Focus events hooked: " .. K.FOCUS_HOOK)
    elseif focusHookAttempts >= K.HOOK_ATTEMPTS then
        focusHookGaveUp = true
        log("Focus events unavailable, checking Focus every 100 ms")
    end
end

local function onLoadMap()
    trackedNpcs = {}
    attributeSet, attributeSetPawn = nil, nil
    cinematicActive = false
    focusAbility = nil
    alwaysOwnsFocus = false
    pawnAddress = nil
end

-- Fix dispatch 2026-12-12 : RegisterLoadMapPreHook retire.
-- Le declenchement du hook LoadMap crashe le jeu sur ce build avant d'executer le callback Lua.
-- Remise a zero deplacee dans la branche changement de pawn de resolvePawn.

local function gameThreadTick()
    if needHook then registerFocusHook() end
    local pawn = resolvePawn()
    if needConfig and pendingConfigText then
        cfg = parseConfig(pendingConfigText)
        applySettings()
    elseif needCamera then
        refreshCamera()
    end
    if focusSignal then
        focusSignal = false
        if not sessionAlive then applyRanges() end
        sessionAlive = true
    end
    if needRanges then applyRanges() end
    if pawn and not highlightPrepared and not wasInFocus then highlightPrepared = applyHighlightColor(pawn) end
    if pawn and (sessionAlive or not focusHookReady) then
        focusTick(pawn)
        sessionAlive = wasInFocus or holdTicks > 0 or npcRestorePending
    end
    alwaysOnTick(pawn)
    syncEnemyHighlight()
end

local function runDispatch()
    pcall(gameThreadTick)
    dispatchPending = false
end

LoopAsync(K.TICK_MS, function()
    if dispatchPending then return false end
    ticks = ticks + 1
    needConfig, needCamera, needRanges, needHook = false, false, false, false
    if ticks % K.CONFIG_TICKS == 0 then
        local text = readConfigText()
        if text and text ~= lastConfigText then
            lastConfigText = text
            pendingConfigText = text
            needConfig = true
        end
        needCamera = not cameraFound
        needHook = not focusHookReady and not focusHookGaveUp and pawnAddress ~= nil
    end
    needRanges = ticks % K.RANGE_TICKS == 0
    local needSession = sessionAlive or focusSignal or not focusHookReady or alwaysOnEnabled()
    if not (needConfig or needCamera or needRanges or needHook or needSession) then return false end
    dispatchPending = true
    local ok = pcall(ExecuteInGameThread, runDispatch)
    if not ok then dispatchPending = false end
    return false
end)

log("Loaded (dispatch fix 2026-12-12)")
