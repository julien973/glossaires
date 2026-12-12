-- NoBossBloodRequirement: boss powers can be learned at a Shrine without drinking the boss's blood.
-- Clears their blood lock in memory. Skill Points, Corruption levels and all other requirements stay.
local subsystem, powers, loaded, queued, ticks = nil, {}, false, false, 0

local function log(message)
    print("[NoBossBloodRequirement] " .. message .. "\n")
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

-- The game's own "blocked by blood" rule: a vampire ability (type 2) with UnlockWithQuest.
-- Their ids are kept, because clearing the flag removes the mark they are found by.
local function openPowers()
    local sub = getSubsystem()
    if not sub then return 0, 0 end
    local seen, opened = 0, 0
    sub.AllTraits:ForEach(function(_, t)
        local trait = t:get()
        if not trait:IsValid() then return end
        local id = trait.Skill_ID:ToString()
        if trait.UnlockWithQuest and trait.SkillType == 2 then powers[id] = true end
        if not powers[id] then return end
        seen = seen + 1
        local changed = false
        if trait.UnlockWithQuest then
            trait.UnlockWithQuest = false
            changed = true
        end
        -- Only levels without a Corruption level carry the blood lock; the others wait for Corruption.
        trait.Levels:ForEach(function(_, e)
            local level = e:get()
            if level.bLocked and (tonumber(level.MutationToUnlock) or 0) <= 0 then
                level.bLocked = false
                changed = true
            end
        end)
        if changed then opened = opened + 1 end
    end)
    return seen, opened
end

local function check()
    local ok, seen, opened = pcall(openPowers)
    queued = false
    if not ok then
        log("Could not change the abilities: " .. tostring(seen))
        return
    end
    loaded = seen > 0
    if opened > 0 then log(string.format("Opened %d abilities that need a boss's blood.", opened)) end
end

-- Checks every 2 s until the perks exist, then every 10 s in case the game locks an ability again.
LoopAsync(2000, function()
    ticks = ticks + 1
    if not queued and (not loaded or ticks % 5 == 0) then
        queued = true
        ExecuteInGameThread(check)
    end
    return false
end)

log("Ready. Boss powers open as soon as the perk data is loaded.")
