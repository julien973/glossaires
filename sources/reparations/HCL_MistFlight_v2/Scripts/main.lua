--BINDING--------------------------------------------------------------------------------------------------------------------------------------------
local KeyToggleFly = Key.Z
local KeyFlyUpward = "SpaceBar"
local KeyFlyDownward = "LeftAlt"
local KeyFlyForward = "W"
local KeyFlyLeft = "A"
local KeyFlyRight = "D"
local KeyFlyBack = "S"
local KeyFastFly = "LeftShift"
local KeySlowFly = "LeftControl"
--GameKeySetting
local ShadowStepKeyCode = Key.Q                         --Set this key to your Shadowstep key in the game. Default is E.
local ShadowStepKeyName = "Q"                           --Set this key name to your Shadowstep key in the game. Default is "E".
------------------------------------------------------------------------------------------------------------------------------------------------------

---SETTING--------------------------------------------------------------------------------------------------------------------------------------------
local NormalFlySpeed = 1300
local FastFlySpeed = 2000
local SlowFlySpeed = 600
------------------------------------------------------------------------------------------------------------------------------------------------------

local UEHelpers = require("UEHelpers")
local IsLoading = false
local FlyOn = false
local FlyCD = false
local IsStarting = 0
local IsEnding = false
local IsSSPressed = false
local IsChecking = false
local WolfOn = false
local VFX1 = nil
local VFX2 = nil
local VFXF = nil
local SFX1 = nil
local FlyCount = 0
local PressType1 = 0
local PressType2 = 0

--GameFunction------------------------------------------------------------------------------------------------------------------------------------------
local function kismet() return StaticFindObject("/Script/Engine.Default__KismetSystemLibrary") end
local function short(path) return path:match("([^/%.]+)$") or path end
local function safe(fn) local ok, r = pcall(fn) if ok then return r end return nil end

local function valid(o) 
    if o == nil then return false end
    local ok, result = pcall(function() return o:IsValid() end)
    return ok and result == true
end

local function unwrap(value)
    if value == nil then return nil end
    local ok, unwrapped = pcall(function() return value:get() end)
    if ok and unwrapped ~= nil then return unwrapped end
    return value
end

local KismetML = nil
local function GetKML() 
	if KismetML == nil or not valid(KismetML) then
		KismetML = StaticFindObject('/Script/Engine.Default__KismetMathLibrary')
	end
	return KismetML
end

local NLa= nil
local function GetVisual() 
	if NLa == nil or not valid(NLa) then
		NLa = StaticFindObject("/Script/Niagara.Default__NiagaraFunctionLibrary")
	end
	return NLa
end

local AKAu= nil
local function GetAudio() 
	if AKAu == nil or not valid(AKAu) then
		AKAu = StaticFindObject("/Script/AkAudio.Default__AkGameplayStatics")
	end
	return AKAu
end

local function IsPaused(Pawn)
	local GameplayStatics = StaticFindObject("/Script/Engine.Default__GameplayStatics")
    if GameplayStatics == nil or Pawn == nil then return false end
    local Success, Paused = pcall(function()
        return GameplayStatics:IsGamePaused(Pawn)
    end)
    return Success and Paused == true
end

local function IsPawnCinematic(Pawn)
    if Pawn == nil then return true end
    local Success, Value = pcall(function()
        return Pawn.bCinematicMode
    end)
    if Success then return Value == true end
    return true
end

local function asset(path)
	local full = path .. "." .. short(path)
	local s = StaticFindObject(full)
	if valid(s) then return s end
	pcall(function() local K = kismet() K:LoadAsset_Blocking(K:Conv_SoftObjPathToSoftObjRef(K:MakeSoftObjectPath(full))) end)
	s = StaticFindObject(full)
	if valid(s) then return s end
	return nil
end

local function IsKeyPressedressed(controller, NAME)
    local fname = UEHelpers.FindOrAddFName(NAME)
    if fname == nil then return false end
    local ok_res, result = pcall(function() 
        return controller:IsInputKeyDown({ KeyName = fname }) 
    end)
    if ok_res then return result == true end
    ok_res, result = pcall(function() 
        return controller:IsInputKeyDown(fname) 
    end)
    return ok_res and result == true
end

local function trim(value)
    return (value:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function get_member(object, name)
    if object == nil then return nil end
    local ok, value = pcall(function() return unwrap(object[name]) end)
    if ok then return value end
    ok, value = pcall(function() return unwrap(object:GetPropertyValue(name)) end)
    return ok and value or nil
end

local function Normalize180(yaw)
    if yaw > 180.0 then
        yaw = yaw - 360.0
    elseif yaw < -180.0 then
        yaw = yaw + 360.0
    end
    return yaw
end

function RotateVector(input_vec, angle_deg)
    local rad = math.rad(angle_deg)
    local sin_theta = math.sin(rad)
    local cos_theta = math.cos(rad)
    return {X = input_vec.X * cos_theta - input_vec.Y * sin_theta, Y = input_vec.X * sin_theta + input_vec.Y * cos_theta, Z = input_vec.Z}
end

--SharedFunction------------------------------------------------------------------------------------------------------------------------------------------
local function PlayShortSound(player, NAME)
	local AkAudio = GetAudio() 
	local PlayerLoc = player:K2_GetActorLocation()
	local SoundEvent1 = StaticFindObject(NAME)
	ExecuteInGameThread(function()
		if PlayerLoc and AkAudio and SoundEvent1 then
			pcall(function() AkAudio:SpawnAkComponentAtLocation(player, SoundEvent1, PlayerLoc, { pitch = 0, Yaw = 0, Roll = 0 }, true, true) end)
		end		
	end)
end

local function GetHealth(player)
	local CHealth = 0.0
	local BHealth = 0.0
	if player:IsVampire() then
        local vampire_set = get_member(player, "VampireAttributeSet")
        if not valid(vampire_set) then
            return 0, 0
        end
		local attribute = get_member(vampire_set, "Blood")		
		CHealth = get_member(attribute, "CurrentValue")
		BHealth = get_member(attribute, "BaseValue")	
	else
        local character_set = get_member(player, "CharacterAttributeSet")
        if not valid(character_set) then
            return 0, 0
        end
		local attribute = get_member(character_set, "Health")	
		CHealth = get_member(attribute, "CurrentValue")
		BHealth = get_member(attribute, "BaseValue")			
	end
	return CHealth, BHealth
end

local function GetSpeed(controller)
	local IsFast = IsKeyPressedressed(controller, KeyFastFly)
	local IsSlow = IsKeyPressedressed(controller, KeySlowFly)
	local SpeedF = NormalFlySpeed						
	if IsFast and not IsSlow  then
		SpeedF = FastFlySpeed
	elseif not IsFast and IsSlow then
		SpeedF = SlowFlySpeed						
	end	
	return SpeedF
end

local function GetRotandVec(controller, forwardVec, FlySpeed, camRot)
	local IsUpPressed = IsKeyPressedressed(controller, KeyFlyUpward)
	local IsDownPressed = IsKeyPressedressed(controller, KeyFlyDownward)
	local IsForPressed = IsKeyPressedressed(controller, KeyFlyForward)
	local IsBackPressed = IsKeyPressedressed(controller, KeyFlyBack)
	local IsLeftPressed = IsKeyPressedressed(controller, KeyFlyLeft)
	local IsRightPressed = IsKeyPressedressed(controller, KeyFlyRight)	
	local FinalRotpitch = camRot.pitch
	local FinalRotYaw = camRot.Yaw
	local FinalDirectionX, FinalDirectionY, FinalDirectionZ = 0, 0, 0
	local FType, HType, VType, MoveType = 0, 0, 0, 0
	if IsForPressed and not IsBackPressed then
		FType = 1
	elseif not IsForPressed and IsBackPressed then
		FType = 2
	end
	if IsLeftPressed and not IsRightPressed then
		HType = 1
	elseif not IsLeftPressed and IsRightPressed then
		HType = 2
	end	
	if IsUpPressed and not IsDownPressed then 
		FinalDirectionZ = FlySpeed
		VType = 1
	elseif not IsUpPressed and IsDownPressed then
		FinalDirectionZ = -1 * FlySpeed
		VType = 2
	end
	if VType > 0 and FType == 0 then
		FinalRotpitch = 0
	elseif VType > 0 and FType > 0 then
		if VType == 1 and FType > 0 then
			FinalRotpitch = 45		
		elseif VType == 1 and FType > 0 then
			FinalRotpitch = -45	
		end
	end	
	if VType == 0 and (FType > 0 or HType > 0) then
		MoveType = 1
	elseif VType == 1 and (FType > 0 or HType > 0) then
		MoveType = 2
	elseif VType == 2 and (FType > 0 or HType > 0) then
		MoveType = 3
	elseif VType == 1 and FType == 0 and HType == 0 then
		MoveType = 4
	elseif VType == 2 and FType == 0 and HType == 0 then
		MoveType = 5		
	end	
	if MoveType == 0 then
		return camRot, {X = 0, Y = 0, Z = 0}, 0
	end
	if HType > 0 then
		if FType == 0 then
			if HType == 1 then
				FinalRotYaw = Normalize180(camRot.Yaw - 90)
			elseif HType == 2 then
				FinalRotYaw = Normalize180(camRot.Yaw + 90)
			end
		elseif FType == 1 then
			if HType == 1 then
				FinalRotYaw = Normalize180(camRot.Yaw - 45)
			elseif HType == 2 then
				FinalRotYaw = Normalize180(camRot.Yaw + 45)
			end		
		elseif FType == 2 then
			if HType == 1 then
				FinalRotYaw = Normalize180(camRot.Yaw - 135)
			elseif HType == 2 then
				FinalRotYaw = Normalize180(camRot.Yaw + 135)
			end			
		end
	elseif FType == 2 then
		FinalRotYaw = Normalize180(camRot.Yaw - 180)
	end		
	if (VType > 0 and FType > 0) or (FType == 0 and HType > 0) then
		local HLength = math.sqrt(forwardVec.X * forwardVec.X + forwardVec.Y * forwardVec.Y)
		if HLength > 0.001 then
			local StandardV = {X = forwardVec.X * FlySpeed / HLength, Y = forwardVec.Y * FlySpeed / HLength, Z = 0}	
			if FType == 2 and HType == 0 then
				StandardV = {X = -1 * forwardVec.X * FlySpeed / HLength, Y = -1 * forwardVec.Y * FlySpeed / HLength, Z = 0}
			elseif FType == 1 and HType == 1 then
				StandardV = RotateVector(StandardV, -45)
			elseif FType == 1 and HType == 2 then
				StandardV = RotateVector(StandardV, 45)		
			elseif FType == 2 and HType == 1 then
				StandardV = RotateVector(StandardV, -135)
			elseif FType == 2 and HType == 2 then
				StandardV = RotateVector(StandardV, 135)	
			elseif FType == 0 and HType == 1 then
				StandardV = RotateVector(StandardV, -90)
			elseif FType == 0 and HType == 2 then
				StandardV = RotateVector(StandardV, 90)					
			end	
			FinalDirectionX = StandardV.X
			FinalDirectionY = StandardV.Y			
		end	
	end
	if VType == 0 and FType > 0 then
		if FType == 1 then
			FinalDirectionZ = forwardVec.Z * FlySpeed
		elseif FType == 2 then
			FinalDirectionZ = -1 * forwardVec.Z * FlySpeed
		end		
		local StandardV = {X = forwardVec.X * FlySpeed, Y = forwardVec.Y * FlySpeed, Z = 0}	
		if FType == 2 and HType == 0 then
			StandardV = {X = -1 * forwardVec.X * FlySpeed, Y = -1 * forwardVec.Y * FlySpeed, Z = 0}	
		elseif FType == 1 and HType == 1 then
			StandardV = RotateVector(StandardV, -45)
		elseif FType == 1 and HType == 2 then
			StandardV = RotateVector(StandardV, 45)		
		elseif FType == 2 and HType == 1 then
			StandardV = RotateVector(StandardV, -135)
		elseif FType == 2 and HType == 2 then
			StandardV = RotateVector(StandardV, 135)			
		end
		FinalDirectionX = StandardV.X
		FinalDirectionY = StandardV.Y		
	end
	local FinalRot = {pitch = FinalRotpitch, Yaw = FinalRotYaw, Roll = 0}
	local FinalDirection = {X = FinalDirectionX, Y = FinalDirectionY, Z = FinalDirectionZ}
	return FinalRot, FinalDirection, MoveType
end

local function ApplyMistEffect(player, PlayerLoc)
	local niagaraLib = GetVisual()
	local VisualEvent1 = asset("/Game/_Dawnwalker/VFX/05_Shadowstep/NS_CombatShadowS_Coen_01")
	local VisualEvent2 = asset("/Game/_Dawnwalker/VFX/05_Shadowstep/NS_CombatShadowS_NPC_01")
	local playerMesh = player.Mesh
	if not niagaraLib or not playerMesh or not playerMesh:IsValid() or not VisualEvent1 or not VisualEvent2 then return end
	ExecuteInGameThread(function()
		pcall(function() VFX1 = niagaraLib:SpawnSystemAttached(VisualEvent1, player.Mesh, FName(""), { X = 0, Y = 0, Z = 0 }, { pitch = 0, Yaw = 0, Roll = 0 }, 2, false, true, 0, false) end)
		pcall(function() VFX2 = niagaraLib:SpawnSystemAttached(VisualEvent2, player.Mesh, FName(""), { X = 0, Y = 0, Z = 120 }, { pitch = 0, Yaw = 0, Roll = 0 }, 2, false, true, 0, false) end)				
	end)		
end

local function try(fn)
    local ok, v = pcall(fn)
    return ok and v or nil
end

local function ref(o)
    if valid(o) then return o end
    local v = try(function() return o:get() end)
    if valid(v) then return v end
    v = try(function() return o:Get() end)
    return valid(v) and v or nil
end

function ForceUnrestrictedWolfForm(player)
    local GA_CLASS = "GA_FastTravelVampireSprint_C"
    local targetGA = nil
    for _, ga in ipairs(FindAllOf(GA_CLASS) or {}) do
        if  valid(ga) then
            local owner = try(function() return ref(ga:GetAvatarActorFromActorInfo()) end)
            if owner and try(function() return owner:GetAddress() end) == try(function() return player:GetAddress() end) then
                targetGA = ga
                break
            end
        end
    end
    if not targetGA then return end
	ExecuteInGameThread(function()
		try(function()
			targetGA.bValuesInitialized = true
			targetGA:InitializeValues({})
		end)
		local callOk, callErr = pcall(function()
			targetGA:SetupWolfForm(true)
		end)	
	end)		
end

function ForceUnrestrictedHumanForm(player)
    local GA_CLASS = "GA_FastTravelVampireSprint_C"
    local targetGA = nil
    for _, ga in ipairs(FindAllOf(GA_CLASS) or {}) do
        if valid(ga) then
            local owner = try(function() return ref(ga:GetAvatarActorFromActorInfo()) end)
            if owner and try(function() return owner:GetAddress() end) == try(function() return player:GetAddress() end) then
                targetGA = ga
                break
            end
        end
    end
    if not targetGA then return end
	ExecuteInGameThread(function()	
		pcall(function() targetGA:SetupWolfForm(false) end)
	end)
end

local function ForceInvisible(PlayerLoc)
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then return end
	local playerMesh = player.Mesh
	if not playerMesh or not playerMesh:IsValid() then return end
	playerMesh:SetVisibility(false, true)
	ApplyMistEffect(player, PlayerLoc)
end

local function RegulateInvisible()
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then return end
	local playerMesh = player.Mesh
	if not playerMesh or not playerMesh:IsValid() then return end
	playerMesh:SetVisibility(false, true)
	local PlayerLoc = player:K2_GetActorLocation()
	if PlayerLoc then
		ApplyMistEffect(player, PlayerLoc)
	end
end

local function RemoveVFX() 						
	if VFX1 ~= nil and VFX1:IsValid() then
		pcall(function() VFX1:K2_DestroyComponent(VFX1) end)
		VFX1 = nil
	end
	if VFX2 ~= nil and VFX2:IsValid() then
		pcall(function() VFX2:K2_DestroyComponent(VFX2) end)
		VFX2 = nil
	end	
end

local function RemoveSFX() 
	if SFX1 ~= nil and SFX1:IsValid() then
		pcall(function() SFX1:K2_DestroyComponent(SFX1) end)	
		SFX1 = nil
	end	
end

function IsPlayerNearGround(player, max_ground_distance)
	local KismetSystemLibrary = StaticFindObject("/Script/Engine.Default__KismetSystemLibrary")
    max_ground_distance = tonumber(max_ground_distance) or 100.0
    local player_location = player:K2_GetActorLocation()
    local trace_start = {X = player_location.X, Y = player_location.Y, Z = player_location.Z}
    local trace_end = {X = player_location.X, Y = player_location.Y, Z = player_location.Z - max_ground_distance - 5.0}
	local trace_success, hit = KismetSystemLibrary:LineTraceSingle(player, trace_start, trace_end, 0, true, {}, 0, {}, true, {R=0, G=1, B=0, A=1}, {R=1, G=0, B=0, A=1}, 0.0)
	if trace_success then
		return true
	else
		return false
    end
    return false
end

local PlPCC = nil
function GetPCCCLS()
	if PlPCC == nil or not valid(PlPCC) then
		PlPCC = StaticFindObject("/Script/DogwoodCombat.PlayerCombatComponent")
	end
	return PlPCC
end

function ForceSheatheWeapon(playerPawn)
    if not valid(playerPawn) then return false end
	local PCC_CLS = GetPCCCLS()
    local pcc = safe(function() return playerPawn:GetComponentByClass(PCC_CLS) end)
    if not valid(pcc) then return false end
    safe(function() pcc:BlockCombat() end)
    safe(function() pcc:SheatheWeapon() end)
end

function UnblockCombat(playerPawn)
    if not valid(playerPawn) then return false end
	local PCC_CLS = GetPCCCLS()
    local pcc = safe(function() return playerPawn:GetComponentByClass(PCC_CLS) end)
    if not valid(pcc) then return false end
	safe(function() pcc:UnblockCombat() end)
end

local function IsShadowStepping(player)
	local ReturnBool = false
	local ssComp = safe(function() return player.ShadowstepComponent end) 
	if valid(ssComp) then
		if tonumber(ssComp:GetShadowstepState()) > 0 then
			ReturnBool = true
		end
	end	
	return ReturnBool
end

local function IsDying(player)
	local ReturnBool = false
	local CH, BH = GetHealth(player) 
	if CH < 0.1 or BH < 0.1 then
		ReturnBool = true
	end	
	return ReturnBool
end

local function IsClawRiding(player)
	local ReturnBool = false
	local cr = nil
	pcall(function() cr = player.ClawRideComponent end)
	if valid(cr) then 
		pcall(function() ReturnBool = cr:GetIsClawRiding() == true end) 
	end	
	return ReturnBool, cr
end

function IsPlayerOnWall(player)
    if player.Mesh:GetAnimInstance().bHasCustomGravity then
        return true
	else
	    return false
    end
end

function InCombatAction(player)
	local ReturnBool = false
	local PCC_CLS = GetPCCCLS()
	local pcc = safe(function() return player:GetComponentByClass(PCC_CLS) end)
	if pcc and pcc:IsValid() then
		local CM = tonumber(pcc:GetCurrentState())
		if not pcc:IsAlive() or pcc:IsInForcedFistfight() or pcc:IsDuringFinisher() or pcc:IsDuringActiveAbility() or CM == 1 or CM == 2 or CM == 3 or CM == 7 or CM == 8 then
			ReturnBool = true
		end
	end	
	return ReturnBool
end
--Fly----------------------------------------------------------------------------------------------------------------------------------------------------
local function SetFlyCD() FlyCD = false end

local function StopFix(player) 
	RemoveVFX()
	RemoveSFX()	
	local controller = UEHelpers:GetPlayerController()
	if controller and controller:IsValid() then 
		local camRot = controller.PlayerCameraManager:GetCameraRotation()
		player:K2_SetActorRotation({ pitch = 0, Yaw = camRot.Yaw, Roll = 0 }, false)
	end
end

local function FinishFly()
	if not FlyCD then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() or IsLoading then 
		ExecuteWithDelay(10, function() FinishFly() end)
	else
		local PCC_CLS = GetPCCCLS()
		local pcc = safe(function() return player:GetComponentByClass(PCC_CLS) end)
		if pcc and pcc:IsValid() then
			if not pcc:IsDuringActiveAbility() then
				local MM = player.CharacterMovement
				if MM and MM:IsValid() then
					FlyCD = false
					if MM.MovementMode == 5 then
						MM.MovementMode = 1
					end
				else
					ExecuteWithDelay(10, function() FinishFly() end)
				end
			else
				ExecuteWithDelay(10, function() FinishFly() end)
			end
		else
			ExecuteWithDelay(10, function() FinishFly() end)
		end
	end
end

local function EndFixPreFix(player) 
	ForceUnrestrictedHumanForm(player)
	RemoveVFX()
	RemoveSFX()
	UnblockCombat(player)
end

local function EndFix(player, controller) 
	EndFixPreFix(player) 
	local camRot = controller.PlayerCameraManager:GetCameraRotation()
	player:K2_SetActorRotation({ pitch = 0, Yaw = camRot.Yaw, Roll = 0 }, false)
	player.CharacterMovement.MovementMode = 5
	FlyCD = true
	ExecuteWithDelay(10, function() FinishFly() end)	
end

local function RemoveFix(player, controller) 
	EndFixPreFix(player)	
	local camRot = controller.PlayerCameraManager:GetCameraRotation()
	player:K2_SetActorRotation({ pitch = 0, Yaw = camRot.Yaw, Roll = 0 }, false)	
end

local function ClearFix(player) 
	EndFixPreFix(player) 
end

local function RemoveFlyFix(player) 
	EndFixPreFix(player)		
	local pawn = UEHelpers:GetPlayer()
	local controller = UEHelpers:GetPlayerController()
	if pawn and pawn:IsValid() and controller and controller:IsValid() then
		local camRot = controller.PlayerCameraManager:GetCameraRotation()
		pawn:K2_SetActorRotation({ pitch = 0, Yaw = camRot.Yaw, Roll = 0 }, false)	
	end
end

local function StopFly(player, CDTime)
	player.CharacterMovement.MovementMode = 1	
	RemoveFlyFix(player) 		
	FlyOn = false
	FlyCD = true
	ExecuteWithDelay(CDTime, function() SetFlyCD() end)					
end

local function SneakFly() 
	FlyCD = false 
	if VFXF ~= nil and VFXF:IsValid() then
		pcall(function() VFXF:K2_DestroyComponent(VFXF) end)
		VFXF = nil
	end	
end

local function GetGamePC(player, controller)
	if not player or not player:IsValid() or not controller or not controller:IsValid() then return 1 end
	if IsPawnCinematic(player) or IsDying(player) or IsLoading then return 2 end
	if IsPaused(player) then return 1 end
	return 0
end

local function GetplayerPC(player)
	if not player or not player:IsValid() then return 1 end
	if IsPawnCinematic(player) or IsDying(player) or IsLoading then return 2 end
	if IsPaused(player) then return 1 end
	return 0
end

local function GetCombatState(player)
	local PCC_CLS = GetPCCCLS()
	local pcc = safe(function() return player:GetComponentByClass(PCC_CLS) end)
	if pcc and pcc:IsValid() then
		if not pcc:IsAlive() or pcc:IsInForcedFistfight() or pcc:IsDuringFinisher() or pcc:IsDuringActiveAbility() or tonumber(pcc:GetCurrentState()) > 0 then
			if pcc:IsDuringActiveAbility() then
				return 1
			else
				return 2
			end
		end
	end	
	local ssComp = safe(function() return player.ShadowstepComponent end) 
	if valid(ssComp) then
		if tonumber(ssComp:GetShadowstepState()) > 0 then
			return 3
		end					
	end	
	return 0
end

local function GetFlyPC(player, controller) 
	local CurrentFState = GetGamePC(player, controller)
	if CurrentFState == 1 then return 1 end
	if CurrentFState == 2 then return 2 end
	local CH, BH = GetHealth(player)
	if player.CharacterMovement.MovementMode ~= 5 or CH < 0.1 or BH < 0.1 then return 2 end
	local CombatState = GetCombatState(player)
	if CombatState == 1 then return 3 end
	if CombatState == 2 then return 5 end
	if CombatState == 3 then return 4 end
	return 0
end

local function KeepFly()
	IsStarting = 0
	if not FlyOn then return end
	local player = UEHelpers:GetPlayer()
	if IsChecking then
		IsChecking = false
		local CheckState = GetplayerPC(player)
		if CheckState == 1 then
			ExecuteWithDelay(10, function() KeepFly() end)
		elseif CheckState == 2 then
			FlyOn = false
			RemoveFlyFix(player) 
		else
			local CombatState = GetCombatState(player)
			local movement = player.CharacterMovement
			if movement and movement:IsFalling() and CombatState == 0 then
				movement.MovementMode = 5
				ExecuteWithDelay(10, function() KeepFly() end)
			else				
				FlyOn = false
				RemoveFlyFix(player) 					
			end			
		end		
	else
		local controller = UEHelpers:GetPlayerController()
		local CurrentFState = GetFlyPC(player, controller) 
		if CurrentFState == 1 then
			ExecuteWithDelay(10, function() KeepFly() end)		
		elseif CurrentFState == 2 then
			FlyOn = false
			IsStarting = 0
			EndFix(player, controller)  	
		elseif CurrentFState > 2 then
			player.CharacterMovement.MovementMode = 1
			FlyOn = false
			IsStarting = 0
			if CurrentFState == 3 then
				EndFix(player, controller) 	
			elseif CurrentFState == 4 then
				ClearFix(player)
			else
				RemoveFix(player, controller)
			end	
		else
			local camRot = controller.PlayerCameraManager:GetCameraRotation()
			local KismetMathLibrary = GetKML() 
			local forwardVec = KismetMathLibrary:GetForwardVector(camRot)
			local CurrentFlySpeed = GetSpeed(controller)
			local FinalRot, FinalDirection, MoveT = GetRotandVec(controller, forwardVec, CurrentFlySpeed, camRot)	
			if MoveT == 0 then
				player.CharacterMovement.Velocity = {X = 0, Y = 0, Z = 0}
				ExecuteWithDelay(10, function() KeepFly() end)								
			else						
				player:K2_SetActorRotation(FinalRot, false)
				local ShouldCheck = false
				local IsSSPreparing = IsKeyPressedressed(controller, ShadowStepKeyName)
				if IsSSPreparing and not IsSSPressed then
					IsSSPressed = true
				elseif IsSSPressed and not IsSSPreparing then
					IsSSPressed = false
					FlyCount = 12
				end
				if FlyCount > 0 and MoveT > 0 then
					FlyCount = FlyCount - 1
					if FlyCount == 1 or FlyCount == 8 then									
						ShouldCheck = true
					end																
				end							
				if not ShouldCheck then	
					player.CharacterMovement.Velocity = FinalDirection								
					ExecuteWithDelay(10, function() KeepFly() end)
				else	
					local startLoc = player:K2_GetActorLocation()
					local TargetLoc = {X = startLoc.X, Y = startLoc.Y, Z = startLoc.Z + 40}									
					if IsPlayerNearGround(player, 250) then
						player.CharacterMovement.Velocity = {X = 0, Y = 0, Z = 20}	
						local TargetLoc = {X = startLoc.X, Y = startLoc.Y, Z = startLoc.Z + 80}
					else
						player.CharacterMovement.Velocity = FinalDirection										
					end									
					player:K2_SetActorLocation(TargetLoc, true, {}, true)
					player.CharacterMovement.MovementMode = 3
					IsChecking = true
					ExecuteWithDelay(10, function() KeepFly() end)							
				end													
			end		
		end	
	end
end

local function RegulateFly() 
	if not FlyOn then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then 
		ExecuteWithDelay(10, function() RegulateFly() end)	
	else
		local movement = player.CharacterMovement
		if IsPawnCinematic(player) or IsLoading or IsDying(player) then
			IsStarting = 0
			FlyCD = false
			FlyOn = false
			StopFix(player) 
		else			
			if movement and movement:IsFalling() then
				movement.MovementMode = 5
				FlyCount, IsChecking = 4, false
				ForceSheatheWeapon(player)
				ForceUnrestrictedWolfForm(player)				
				RegulateInvisible()				
				ExecuteWithDelay(10, function() KeepFly() end)
			else
				IsStarting = 0
				FlyOn = false
				FlyCD = false
				StopFix(player) 
			end		
		end
	end
end

local function RegulateClaw() 
	if not FlyOn then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then 
		ExecuteWithDelay(10, function() RegulateClaw() end)	
	else
		local movement = player.CharacterMovement
		if IsPawnCinematic(player) or IsLoading or IsDying(player) then
			IsStarting = 0
			FlyOn = false
			FlyCD = false
			StopFix(player) 
		else
			if movement and movement:IsFalling() then
				movement.MovementMode = 5
				FlyCount, IsChecking = 11, false
				ForceSheatheWeapon(player)
				ForceUnrestrictedWolfForm(player)				
				RegulateInvisible()				
				ExecuteWithDelay(10, function() KeepFly() end)
			else
				IsStarting = 0
				FlyOn = false
				FlyCD = false
				StopFix(player) 				
			end		
		end
	end
end

local function ToggleFly()
	if FlyCD or IsLoading or IsStarting > 0 then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then return end	
	if IsPaused(player) or IsPawnCinematic(player) then return end	
	if not FlyOn then
		if IsDying(player) then return end
		local CanToggleon = true
		local PlayerLoc = player:K2_GetActorLocation()
		local AkAudio = GetAudio() 	
		local niagaraLib = GetVisual()
		if player.CharacterMovement.MovementMode == 5 or IsShadowStepping(player) or WolfOn then
			PlayShortSound(player, "/Game/Audio/AK_Events/Events/Gameplay/SpecialAbilities/MC_ShadowStep_Out.MC_ShadowStep_Out")
			FlyCD = true
			ExecuteWithDelay(50, function() SetFlyCD() end)
		elseif player.bIsCrouched or player:IsInWolfForm() or InCombatAction(player) or IsPlayerOnWall(player) then
			local SoundEvent1 = StaticFindObject("/Game/Audio/AK_Events/Events/Gameplay/SpecialAbilities/MC_ShadowStep_Out.MC_ShadowStep_Out")
			local VisualEvent1 = asset("/Game/_Dawnwalker/VFX/05_Shadowstep/NS_CombatShadowS_Coen_01")
			ExecuteInGameThread(function()
				if PlayerLoc and AkAudio and SoundEvent1 then
					pcall(function() AkAudio:SpawnAkComponentAtLocation(player, SoundEvent1, PlayerLoc, { pitch = 0, Yaw = 0, Roll = 0 }, true, true) end)
				end	
				if niagaraLib and VisualEvent1 then
					pcall(function() VFXF = niagaraLib:SpawnSystemAttached(VisualEvent1, player.Mesh, FName(""), { X = 0, Y = 0, Z = 0 }, { pitch = 0, Yaw = 0, Roll = 0 }, 2, false, true, 0, false) end)
				end					
			end)
			FlyCD = true
			ExecuteWithDelay(100, function() SneakFly() end)
		else
			FlyOn = true
			IsStarting = 1
			local SoundEvent1 = StaticFindObject("/Game/Audio/AK_Events/Events/ShadowStepStart.ShadowStepStart")
			ExecuteInGameThread(function()
				if PlayerLoc and AkAudio and SoundEvent1 then
					pcall(function() SFX1 = AkAudio:SpawnAkComponentAtLocation(player, SoundEvent1, PlayerLoc, { pitch = 0, Yaw = 0, Roll = 0 }, true, true) end)
					if valid(SFX1) then SFX1:K2_AttachToComponent(player.RootComponent, FName(""), 2, 2, 2, false) end				
				end			
			end)
			local IsCR, cr = IsClawRiding(player)
			if IsCR and valid (cr) then
				pcall(function() cr:ExitClawRideGracefully() end)
				ExecuteWithDelay(10, function() RegulateClaw() end)
			else
				local movement = player.CharacterMovement
				if movement and movement:IsFalling() then
					movement.MovementMode = 5
					FlyCount, IsChecking = 4, false
					ForceSheatheWeapon(player)
					ForceUnrestrictedWolfForm(player)
					ForceInvisible(PlayerLoc)						
					ExecuteWithDelay(10, function() KeepFly() end)					
				else
					local startLoc = player:K2_GetActorLocation()
					local TargetLoc = {X = startLoc.X, Y = startLoc.Y, Z = startLoc.Z + 180}
					player:K2_SetActorLocation(TargetLoc, true, {}, true)
					movement.MovementMode = 3					
					ExecuteWithDelay(10, function() RegulateFly() end)										
				end									
			end			
		end
	else
		StopFly(player, 100)		
	end						
end

local function PrepareToggle()
	if FlyCD or IsLoading or IsStarting > 0 then return end
	ExecuteWithDelay(1, function()
		ToggleFly()
	end)					
end

--Wolf----------------------------------------------------------------------------------------------------------------------------------------------------
local function StopWolf(player)
	ForceUnrestrictedHumanForm(player)
	WolfOn = false
	UnblockCombat(player)
end

local function KeepWolf()
	IsStarting = 0
	if not WolfOn then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then	
		ExecuteWithDelay(10, function() KeepWolf() end)
	else
		if not player:IsInWolfForm() then 
			WolfOn = false
			UnblockCombat(player)
			return 
		end	
		if IsPaused(player) then
			ExecuteWithDelay(10, function() KeepWolf() end)
		else
			local IsCR, cr = IsClawRiding(player)
			if IsPawnCinematic(player) or IsDying(player) or IsLoading or IsCR or IsPlayerOnWall(player) then
				StopWolf(player)
			else
				local ShouldSW = GetCombatState(player)
				if ShouldSW > 0 or IsShadowStepping(player) or player.CharacterMovement.MovementMode == 5 then
					StopWolf(player)
					FlyCD = true
					ExecuteWithDelay(50, function() SetFlyCD() end)				
				else
					ExecuteWithDelay(10, function() KeepWolf() end)
				end
			end
		end		
	end
end

local function ToggleWolf()
	if FlyOn or FlyCD or IsLoading or IsStarting > 0 then return end
	local player = UEHelpers:GetPlayer()
	if not player or not player:IsValid() then return end
	if IsPaused(player) or IsPawnCinematic(player) then return end	
	if not WolfOn then
		if IsDying(player) then return end		
		local IsCR, cr = IsClawRiding(player)
		if player:IsInWolfForm() or player.CharacterMovement.MovementMode == 5 or IsShadowStepping(player) then
			PlayShortSound(player, "/Game/Audio/AK_Events/Events/Gameplay/SpecialAbilities/MC_ShadowStep_Out.MC_ShadowStep_Out")
			FlyCD = true
			ExecuteWithDelay(50, function() SetFlyCD() end)	
		elseif player.bIsCrouched or InCombatAction(player) or IsCR or IsPlayerOnWall(player) then
			local AkAudio = GetAudio() 	
			local niagaraLib = GetVisual()
			local SoundEvent1 = StaticFindObject("/Game/Audio/AK_Events/Events/Gameplay/SpecialAbilities/MC_ShadowStep_Out.MC_ShadowStep_Out")
			local VisualEvent1 = asset("/Game/_Dawnwalker/VFX/05_Shadowstep/NS_CombatShadowS_Coen_01")
			local PlayerLoc = player:K2_GetActorLocation()
			ExecuteInGameThread(function()
				if PlayerLoc and AkAudio and SoundEvent1 then
					pcall(function() AkAudio:SpawnAkComponentAtLocation(player, SoundEvent1, PlayerLoc, { pitch = 0, Yaw = 0, Roll = 0 }, true, true) end)
				end	
				if niagaraLib and VisualEvent1 then
					pcall(function() VFXF = niagaraLib:SpawnSystemAttached(VisualEvent1, player.Mesh, FName(""), { X = 0, Y = 0, Z = 0 }, { pitch = 0, Yaw = 0, Roll = 0 }, 2, false, true, 0, false) end)
				end					
			end)
			FlyCD = true
			ExecuteWithDelay(100, function() SneakFly() end)		
		else
			WolfOn = true
			ForceSheatheWeapon(player)
			ForceUnrestrictedWolfForm(player)
			IsStarting = 1
			ExecuteWithDelay(10, function() KeepWolf() end)
		end
	else
		StopWolf(player)
		FlyCD = true
		ExecuteWithDelay(100, function() SetFlyCD() end)			
	end
end

local function PrepareWolfToggle()
	if FlyOn or FlyCD or IsLoading or IsStarting > 0 then return end
	ExecuteWithDelay(1, function()
		ToggleWolf()
	end)					
end

--KeyBinding------------------------------------------------------------------------------------------------------------------------------------------
RegisterKeyBind(KeyToggleFly, {ModifierKey.NONE}, function()
	ExecuteInGameThread(PrepareToggle)
end)

RegisterKeyBind(KeyToggleFly, {ModifierKey.SHIFT}, function()
	--ExecuteInGameThread(PrepareWolfToggle)
end)

RegisterKeyBind(ShadowStepKeyCode, {}, function()
	if FlyOn and not IsSSPressed then IsSSPressed = true end
end)

--Hook------------------------------------------------------------------------------------------------------------------------------------------------
RegisterHook("/Script/Engine.PlayerController:ClientRestart", function()
	IsStarting, FlyOn, FlyCD, WolfOn = 0, false, false, false	
	KismetML, NLa, AKAu, PlPCC, VFX1, VFX2, VFXF, SFX1 = nil, nil, nil, nil, nil, nil, nil, nil
end)

-- Fix dispatch 2026-12-12 : hooks LoadMap retires (le declenchement du hook crashe le jeu sur ce build avant d'executer le callback Lua).
-- IsLoading reste desormais toujours false : pendant les chargements, la securite est assuree par la validation du pawn et par le hook ClientRestart ci-dessus (remise a zero complete de l'etat a chaque changement de carte).
print("[HCL_MistFlight] dispatch fix 2026-12-12 actif\n")
--End------------------------------------------------------------------------------------------------------------------------------------------------



