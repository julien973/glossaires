-- NoPerkCorruptionRequirement: vampire perk levels that need a Corruption level can be learned without it.
-- Clears the lock on those levels in memory. Skill Points and all other requirements stay.
local subsystem, loaded, queued, ticks = nil, false, false, 0

local function log(message)
    print("[NoPerkCorruptionRequirement] " .. message .. "\n")
end

-- FindAllOf walks every object on this build, so the subsystem is found once and kept.
local function getSubsystem()
    if subsystem and subsystem:IsValid() then return subsystem end
    subsystem = nil
    for _, obj in ipairs(FindAllOf("CharacterDevelopmentSubsystem") or {}) do
        if obj:IsValid() and not obj:GetFullName():find("Default__", 1, true) then
            subsystem = obj
            break
        end
    end
    return subsystem
end

-- A level needs Corruption when MutationToUnlock is above 0; the game keeps it shut with bLocked.
local function openLevels()
    local sub = getSubsystem()
    if not sub then return 0, 0, 0 end
    local seen, changed, opened = 0, 0, 0
    sub.AllTraits:ForEach(function(_, t)
        local trait = t:get()
        if not trait:IsValid() then return end
        local gated, before = false, opened
        trait.Levels:ForEach(function(_, e)
            local level = e:get()
            if (tonumber(level.MutationToUnlock) or 0) > 0 then
                gated = true
                if level.bLocked then
                    level.bLocked = false
                    opened = opened + 1
                end
            end
        end)
        if gated then seen = seen + 1 end
        if opened > before then changed = changed + 1 end
    end)
    return seen, changed, opened
end

local function check()
    local ok, seen, changed, opened = pcall(openLevels)
    queued = false
    if not ok then
        log("Could not change the perk levels: " .. tostring(seen))
        return
    end
    loaded = seen > 0
    if opened > 0 then
        log(string.format("Opened %d perk levels that need a Corruption level, on %d perks.", opened, changed))
    end
end

-- Checks every 2 s until the perks exist, then every 10 s in case the game locks a level again.
LoopAsync(2000, function()
    ticks = ticks + 1
    if not queued and (not loaded or ticks % 5 == 0) then
        queued = true
        ExecuteInGameThread(check)
    end
    return false
end)

log("Ready. Perk levels that need a Corruption level open as soon as the perk data is loaded.")
