-- AncaRearMaskQA v2 (reparation dispatch, 12/12/2026)
-- Les hooks LoadMap crashe le jeu sur ce build (dispatch UE4SS casse
-- avant d'executer le callback). Remplaces par : une application au
-- demarrage + une re-application a chaque reaparition du personnage
-- (ClientRestart) + une verification periodique legere tous les 10 s.
-- patch() est idempotent (early return "Verified mask 34") et son
-- affichage est deduplique, donc aucun spam de log.
-- Dawnwalker 1.2 compatibility: Anca outfit coverage only.
local path = "/Game/_Dawnwalker/Inventory/DataTables/DT_Garments.DT_Garments"
local last
local function emit(message)
    if last ~= message then
        print("[AncaRearMaskQA] " .. message)
        last = message
    end
end
local function patch()
    local ok, result = pcall(function()
        local tableObject = StaticFindObject(path)
        if not tableObject or not tableObject:IsValid() then return "Waiting for DT_Garments" end
        local row = tableObject:FindRow("HFA_Anca_Torso_A")
        if not row then return "Anca row not found; no write" end
        local mesh = row.Mesh
        local old = mesh.TorsoBodyMask
        if old == 34 then return "Verified mask 34" end
        if old ~= 58 and old ~= 62 then return "Unexpected mask " .. tostring(old) .. "; no write" end
        mesh.TorsoBodyMask = 34
        local actual = tableObject:FindRow("HFA_Anca_Torso_A").Mesh.TorsoBodyMask
        if actual ~= 34 then return "Readback failed: " .. tostring(actual) end
        return ("Applied %d -> 34; verified live readback"):format(old)
    end)
    emit(ok and result or ("Skipped: " .. tostring(result)))
end
-- Fix dispatch 2026-12-12 : hooks LoadMap retires (le declenchement du hook crashe le jeu sur ce build avant d'executer le callback Lua).
RegisterHook("/Script/Engine.PlayerController:ClientRestart", function() patch() end)
LoopAsync(10000, function() ExecuteInGameThread(patch) return false end)
ExecuteInGameThread(patch)
print("[AncaRearMaskQA] dispatch fix 2026-12-12 actif\n")
