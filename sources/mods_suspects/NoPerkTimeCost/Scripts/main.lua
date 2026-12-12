-- NoPerkTimeCost: learning a perk level no longer advances time.
-- Sets every perk level's time cost to 0 in memory. Skill Points and other requirements stay.
local subsystem, loaded, queued, ticks = nil, false, false, 0

local function log(message)
    print("[NoPerkTimeCost] " .. message .. "\n")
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

local function removeTimeCosts()
    local sub = getSubsystem()
    if not sub then return 0, 0 end
    local total, removed = 0, 0
    sub.AllTraits:ForEach(function(_, t)
        local trait = t:get()
        if not trait:IsValid() then return end
        trait.Levels:ForEach(function(_, e)
            local level = e:get()
            total = total + 1
            if (tonumber(level.TimeCost) or 0) ~= 0 then
                level.TimeCost = 0
                removed = removed + 1
            end
        end)
    end)
    return total, removed
end

local function check()
    local ok, total, removed = pcall(removeTimeCosts)
    queued = false
    if not ok then
        log("Could not change the perk costs: " .. tostring(total))
        return
    end
    loaded = total > 0
    if removed > 0 then log(string.format("Removed the time cost from %d of %d perk levels.", removed, total)) end
end

-- Checks every 2 s until the perks exist, then every 10 s in case the game restores the costs.
LoopAsync(2000, function()
    ticks = ticks + 1
    if not queued and (not loaded or ticks % 5 == 0) then
        queued = true
        ExecuteInGameThread(check)
    end
    return false
end)

log("Ready. Perk time costs are removed as soon as the perk data is loaded.")
