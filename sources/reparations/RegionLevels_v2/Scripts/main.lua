-- PATCH v2 "boot-safe" (2026-12-12, Vibe pour Julien) : recherche du
-- controleur deplacee dans le fil du jeu ; le balayage d'objets au demarrage
-- ne se fait plus depuis le fil du mod. Detail dans la section inGame.
-- RegionLevels: дописывает диапазон уровней к названиям владений и районов на карте.
--
-- ПОЧЕМУ НЕ ЧЕРЕЗ ЛОКАЛИЗАЦИЮ. Пак с .locres подменяет файл целиком, поэтому такой мод
-- нельзя поставить ПОВЕРХ чужого перевода — он бы его затёр. Здесь текст правится в уже
-- готовом виджете, так что мод работает с любым переводом.
--
-- КАК ОПОЗНАЁМ МЕТКУ. По тексту, сверяя со вшитой таблицей названий. Она собрана
-- из локализаций самой игры (15 культур из Dawnwalker-Windows.pak) плюс русская
-- из нашей сборки перевода — 240 названий, пересобирается gen_region_names.py.
--
-- Два способа до этого не сработали, и оба стоили запуска игры:
--   * ПО МЕСТУ — у метки читается позиция её внутреннего слота (у всех районов это
--     (60..115, 24)), а не координата на карте. Поправка «по ближайшей» подогнала все
--     восемь районов к одному владению, и Окраины Свартрау получили чужие уровни.
--   * СПРОСИТЬ У ИГРЫ через UKismetTextLibrary::TextFromStringTable — падение
--     EXCEPTION_ACCESS_VIOLATION при чтении 0x70. Нативное падение pcall не ловит.
--
-- У района своих уровней нет вовсе (виджет District пустой: только Label, Outline, Text),
-- поэтому район наследует владение, внутри которого лежит. Проверено по маске
-- ValleyRegionMap: вокруг каждой метки района на 5 км сплошь одно владение.

local TAG = "[RegionLevels] "
local REGION_CLASS   = "WBP_Map_Label_RegionOutlined_C"
local DISTRICT_CLASS = "WBP_Map_Label_DistrictOutlined_C"
-- Плашка с названием местности, всплывающая в мире при входе во владение.
-- В русской сборке уровни были вшиты в само название и показывались и здесь тоже.
--
-- Это НЕ WBP_TitleCard: у той в TitleLabel лежит болванка редактора «Sample Text».
-- Настоящая плашка — панель уведомлений, в ней ключ NewAreaLabel («New Region
-- Discovered»), заголовок в HeaderLabel, а само название в NameLabel.
-- (класс плашки нужен только для справки: ищем её не поиском, а хуком по пути ниже)

local VERBOSE = false         -- подробный лог по каждой метке; для разбора включить

-- Диапазоны владений — из DT_ValleyRegionData.
-- Районы наследуют владение, в котором стоит их метка (координаты меток взяты из
-- Blockout_Valley_MapLabels и сверены с маской владений).
local LEVELS = {
    LasleaGlen      = { 1,  3 },
    BriarSloughs    = { 8, 16 },
    MaragirWealds   = { 10, 18 },
    StTynasGrove    = { 15, 23 },
    SvartauCity     = { 17, 25 },
    BoarsBack       = { 22, 30 },
    Rockfalls       = { 24, 32 },
    Silts           = { 29, 37 },
    TantariWoods    = { 31, 39 },
    GriefbergCastle = { 36, 50 },
    -- районы Свартрау: все внутри SvartauCity
    Altenmarkt       = { 17, 25 },
    Neustadt         = { 17, 25 },
    Silberstein      = { 17, 25 },
    CathedralComplex = { 17, 25 },
    Middens          = { 17, 25 },
    SvartauOutskirts = { 17, 25 },
    -- прочие районы
    Parlita = { 22, 30 },     -- внутри BoarsBack
    Maragir = { 10, 18 },     -- внутри MaragirWealds
    -- ВНИМАНИЕ: у Tantari координат нет ни в одном кэше меток, поэтому владение
    -- выведено по смыслу — это селение, давшее имя Лесам Тантари. Не измерено.
    Tantari = { 31, 39 },
}

-- Названия владений и районов на всех языках игры.
-- Собрано gen_region_names.py из локализаций самой игры (15 культур)
-- плюс русская из нашей сборки перевода. Пересобрать после патча игры.
local NAMES = {
    ["Altenmarkt"] = "Altenmarkt",
    ["Starý trh"] = "Altenmarkt",
    ["Альтенмаркт"] = "Altenmarkt",
    ["アルテンマルクト"] = "Altenmarkt",
    ["奥滕马克特"] = "Altenmarkt",
    ["舊市場"] = "Altenmarkt",
    ["알텐마르크트"] = "Altenmarkt",
    ["Barłogi"] = "BoarsBack",
    ["Boar's Back"] = "BoarsBack",
    ["Canto do Varrasco"] = "BoarsBack",
    ["Domuz Postu"] = "BoarsBack",
    ["Dorso del Cinghiale"] = "BoarsBack",
    ["Ebersrück"] = "BoarsBack",
    ["Kančí hřbet"] = "BoarsBack",
    ["Lomo de Jabalí"] = "BoarsBack",
    ["Sangléchine"] = "BoarsBack",
    ["Vaddisznó-hát"] = "BoarsBack",
    ["Кабаний хребет"] = "BoarsBack",
    ["ボアーズバック"] = "BoarsBack",
    ["猪背岭"] = "BoarsBack",
    ["野豬嶺"] = "BoarsBack",
    ["멧돼지 등"] = "BoarsBack",
    ["Briar Sloughs"] = "BriarSloughs",
    ["Ciénaga de Zarzas"] = "BriarSloughs",
    ["Ciénagas de las Zarzas"] = "BriarSloughs",
    ["Dikenli Sazlıklar"] = "BriarSloughs",
    ["Dorngraben"] = "BriarSloughs",
    ["Hanga-láp"] = "BriarSloughs",
    ["Lamaçal Espinhoso"] = "BriarSloughs",
    ["Paludi di Briar"] = "BriarSloughs",
    ["Palus-Brandey"] = "BriarSloughs",
    ["Vřesoviště"] = "BriarSloughs",
    ["Wrzosowiska"] = "BriarSloughs",
    ["Терновые топи"] = "BriarSloughs",
    ["ブライア湿地"] = "BriarSloughs",
    ["荆棘沼地"] = "BriarSloughs",
    ["荊棘沼澤"] = "BriarSloughs",
    ["들장미 수렁"] = "BriarSloughs",
    ["A katedrális\nkomplexuma"] = "CathedralComplex",
    ["Budova\nkatedrály"] = "CathedralComplex",
    ["Complejo\nde la catedral"] = "CathedralComplex",
    ["Complesso\ndella cattedrale"] = "CathedralComplex",
    ["Complexo\nda Catedral"] = "CathedralComplex",
    ["Ensemble\ncathédral"] = "CathedralComplex",
    ["Katedral\nKompleksi"] = "CathedralComplex",
    ["Kathedrale"] = "CathedralComplex",
    ["Kompleks\nkatedralny"] = "CathedralComplex",
    ["The Cathedral\nComplex"] = "CathedralComplex",
    ["Соборный\nкомплекс"] = "CathedralComplex",
    ["大教堂\n建筑群"] = "CathedralComplex",
    ["大教堂區"] = "CathedralComplex",
    ["大聖堂\n敷地"] = "CathedralComplex",
    ["대성당\n단지"] = "CathedralComplex",
    ["Burg Greifberg"] = "GriefbergCastle",
    ["Castel Greifberg"] = "GriefbergCastle",
    ["Castello di Greifberg"] = "GriefbergCastle",
    ["Castelo de Greifberg"] = "GriefbergCastle",
    ["Castillo de Greifberg"] = "GriefbergCastle",
    ["Greifberg Castle"] = "GriefbergCastle",
    ["Greifberg vár"] = "GriefbergCastle",
    ["Greifberg Kalesi"] = "GriefbergCastle",
    ["Hrad Greifberg"] = "GriefbergCastle",
    ["Zamek Greifberg"] = "GriefbergCastle",
    ["Замок Грайфберг"] = "GriefbergCastle",
    ["グライフベルグ城"] = "GriefbergCastle",
    ["格里夫堡"] = "GriefbergCastle",
    ["格雷夫堡"] = "GriefbergCastle",
    ["그라이프베르크 성"] = "GriefbergCastle",
    ["Cañada de Laslea"] = "LasleaGlen",
    ["Grota de Laslea"] = "LasleaGlen",
    ["Laslea Glen"] = "LasleaGlen",
    ["Laslea Vadisi"] = "LasleaGlen",
    ["Laslea-Schlucht"] = "LasleaGlen",
    ["Laslejská soutěska"] = "LasleaGlen",
    ["Laszlea környéke"] = "LasleaGlen",
    ["Vallata di Laslea"] = "LasleaGlen",
    ["Vallon de Laslea"] = "LasleaGlen",
    ["Wąwóz Laslei"] = "LasleaGlen",
    ["Лощина Ласлеи"] = "LasleaGlen",
    ["ラスレア谷"] = "LasleaGlen",
    ["拉斯利亚峡谷"] = "LasleaGlen",
    ["拉斯萊亞谷地"] = "LasleaGlen",
    ["라슬레아 협곡"] = "LasleaGlen",
    ["Maragir"] = "Maragir",
    ["Maragir"] = "Maragir",
    ["Марагир"] = "Maragir",
    ["マラギール"] = "Maragir",
    ["馬拉吉爾"] = "Maragir",
    ["马拉基尔"] = "Maragir",
    ["마라기르"] = "Maragir",
    ["Arboleda de Maragir"] = "MaragirWealds",
    ["Bosques de Maragir"] = "MaragirWealds",
    ["Floresta de Maragir"] = "MaragirWealds",
    ["Forêts de Maragir"] = "MaragirWealds",
    ["Knieje Maragiru"] = "MaragirWealds",
    ["Maragir Wealds"] = "MaragirWealds",
    ["Maragir-erdőség"] = "MaragirWealds",
    ["Maragirský hvozd"] = "MaragirWealds",
    ["Maragir Kırları"] = "MaragirWealds",
    ["Selva di Maragir"] = "MaragirWealds",
    ["Wälder von Maragir"] = "MaragirWealds",
    ["Марагирское полесье"] = "MaragirWealds",
    ["マラギールの森"] = "MaragirWealds",
    ["馬拉吉爾林地"] = "MaragirWealds",
    ["马拉基尔原野"] = "MaragirWealds",
    ["마라기르 삼림"] = "MaragirWealds",
    ["Bauges"] = "Middens",
    ["Gettó"] = "Middens",
    ["Gosse"] = "Middens",
    ["Middens"] = "Middens",
    ["Muladar"] = "Middens",
    ["Middens"] = "Middens",
    ["Pudridero"] = "Middens",
    ["Splaškov"] = "Middens",
    ["Szczątki"] = "Middens",
    ["Tumuli"] = "Middens",
    ["Свалки"] = "Middens",
    ["ミデンズ"] = "Middens",
    ["下城区"] = "Middens",
    ["荒穢區"] = "Middens",
    ["미든스"] = "Middens",
    ["Neustadt"] = "Neustadt",
    ["Нойштадт"] = "Neustadt",
    ["ノイシュタット"] = "Neustadt",
    ["新城區"] = "Neustadt",
    ["纽施塔特"] = "Neustadt",
    ["노이슈타트"] = "Neustadt",
    ["Parlita"] = "Parlita",
    ["Parlita"] = "Parlita",
    ["Perleta"] = "Parlita",
    ["Парлита"] = "Parlita",
    ["パルリタ"] = "Parlita",
    ["帕利塔"] = "Parlita",
    ["帕里塔"] = "Parlita",
    ["팔리타"] = "Parlita",
    ["Desfiladero"] = "Rockfalls",
    ["Despeñadero"] = "Rockfalls",
    ["Felssturz"] = "Rockfalls",
    ["Kamenopád"] = "Rockfalls",
    ["Kayadibi"] = "Rockfalls",
    ["Osuwiska"] = "Rockfalls",
    ["Picco Franoso"] = "Rockfalls",
    ["Rocha Caída"] = "Rockfalls",
    ["Rockfalls"] = "Rockfalls",
    ["Sziklazuhatag"] = "Rockfalls",
    ["Tomberoche"] = "Rockfalls",
    ["Камнепады"] = "Rockfalls",
    ["ロックフォールズ"] = "Rockfalls",
    ["落石山"] = "Rockfalls",
    ["바위내림 산"] = "Rockfalls",
    ["Silberstein"] = "Silberstein",
    ["Silberstein"] = "Silberstein",
    ["Зильберштайн"] = "Silberstein",
    ["シルベルシュタイン"] = "Silberstein",
    ["希博斯坦"] = "Silberstein",
    ["銀石區"] = "Silberstein",
    ["실베르슈타인"] = "Silberstein",
    ["A Sárság"] = "Silts",
    ["Agro Limoso"] = "Silts",
    ["El Arenal"] = "Silts",
    ["El Sedimento"] = "Silts",
    ["Les Limons"] = "Silts",
    ["Nánosy"] = "Silts",
    ["Os Bancos de Lodo"] = "Silts",
    ["Schlicklande"] = "Silts",
    ["Szlam"] = "Silts",
    ["The Silts"] = "Silts",
    ["Çökelge"] = "Silts",
    ["Илистые земли"] = "Silts",
    ["シルト"] = "Silts",
    ["沉沙领"] = "Silts",
    ["淤泥地"] = "Silts",
    ["토사지"] = "Silts",
    ["Arboleda de Santa Tyna"] = "StTynasGrove",
    ["Azize Tyna Koruluğu"] = "StTynasGrove",
    ["Boschetto di Santa Tyna"] = "StTynasGrove",
    ["Bosque de Santa Tyna"] = "StTynasGrove",
    ["Bosquet de sainte Tyna"] = "StTynasGrove",
    ["Hain der heiligen Tyna"] = "StTynasGrove",
    ["Háj svaté Tyny"] = "StTynasGrove",
    ["St. Tyna's Grove"] = "StTynasGrove",
    ["Szent Tina-liget"] = "StTynasGrove",
    ["Zagajnik Świętej Tyny"] = "StTynasGrove",
    ["Роща св. Тины"] = "StTynasGrove",
    ["圣缇娜之林"] = "StTynasGrove",
    ["聖ティナの林"] = "StTynasGrove",
    ["聖緹娜樹林"] = "StTynasGrove",
    ["성 티나의 숲"] = "StTynasGrove",
    ["Cidade de Svartrau"] = "SvartauCity",
    ["Città di Svartrau"] = "SvartauCity",
    ["Ciudad de Svartrau"] = "SvartauCity",
    ["Miasto Svartrau"] = "SvartauCity",
    ["Město Svartrau"] = "SvartauCity",
    ["Stadt Svartrau"] = "SvartauCity",
    ["Svartrau City"] = "SvartauCity",
    ["Svartrau városa"] = "SvartauCity",
    ["Svartrau Şehri"] = "SvartauCity",
    ["Ville de Svartrau"] = "SvartauCity",
    ["Город Свартрау"] = "SvartauCity",
    ["スヴァルトラウ市"] = "SvartauCity",
    ["斯瓦特劳城"] = "SvartauCity",
    ["斯瓦特洛城"] = "SvartauCity",
    ["스바르트라우 시"] = "SvartauCity",
    ["Abords de Svartrau"] = "SvartauOutskirts",
    ["Afueras de Svartrau"] = "SvartauOutskirts",
    ["Arredores de Svartrau"] = "SvartauOutskirts",
    ["Obrzeża Svartrau"] = "SvartauOutskirts",
    ["Sobborghi di Svartrau"] = "SvartauOutskirts",
    ["Svartrau Kenar Mahalleleri"] = "SvartauOutskirts",
    ["Svartrau Outskirts"] = "SvartauOutskirts",
    ["Svartrau külterülete"] = "SvartauOutskirts",
    ["Svartrauské předměstí"] = "SvartauOutskirts",
    ["Vorstadt von Svartrau"] = "SvartauOutskirts",
    ["Окраины Свартрау"] = "SvartauOutskirts",
    ["スヴァルトラウ郊外"] = "SvartauOutskirts",
    ["斯瓦特劳郊外"] = "SvartauOutskirts",
    ["斯瓦特洛郊區"] = "SvartauOutskirts",
    ["스바르트라우 외곽"] = "SvartauOutskirts",
    ["Tantari"] = "Tantari",
    ["Tantari"] = "Tantari",
    ["Тантари"] = "Tantari",
    ["タンタリ"] = "Tantari",
    ["坦塔利"] = "Tantari",
    ["坦塔里"] = "Tantari",
    ["탄타리"] = "Tantari",
    ["Bois de Tantari"] = "TantariWoods",
    ["Bosco di Tantari"] = "TantariWoods",
    ["Bosques de Tantari"] = "TantariWoods",
    ["Floresta de Tantari"] = "TantariWoods",
    ["Puszcza Tantari"] = "TantariWoods",
    ["Tantari Woods"] = "TantariWoods",
    ["Tantari-erdő"] = "TantariWoods",
    ["Tantarské lesy"] = "TantariWoods",
    ["Tantari Ormanı"] = "TantariWoods",
    ["Wälder von Tantari"] = "TantariWoods",
    ["Леса Тантари"] = "TantariWoods",
    ["タンタリの森"] = "TantariWoods",
    ["坦塔利森林"] = "TantariWoods",
    ["坦塔里森林"] = "TantariWoods",
    ["탄타리 숲"] = "TantariWoods",
}

local DASH = "–"

local function log(s) print(TAG .. tostring(s) .. "\n") end

-- ОБЩИЕ НАСТРОЙКИ ATLAS OF DAWN. Мод идёт в одном архиве с мини-картой, и
-- выключателем служит ключ Levels в её файле настроек — он же виден в меню
-- Mod Settings. Путь считаем от своего скрипта, а не от рабочей папки: при
-- запуске через ярлык или Vortex она бывает другой. Меню необязательно: файл
-- правится руками, а без файла мод работает как раньше.
local SETTINGS = ((debug.getinfo(1, "S") or {}).source or "")
    :gsub("^@", ""):gsub("\\", "/"):match("^(.*)/[^/]+$")
SETTINGS = SETTINGS and (SETTINGS .. "/../../MinimapOwn/Scripts/settings.ini") or nil
local levelsOn, settingsText = 1, nil

--- Возвращает новое значение, только если оно изменилось; иначе nil.
local function readLevels()
    if SETTINGS == nil then return nil end
    local f = io.open(SETTINGS, "r")
    if f == nil then return nil end
    local text = f:read("a")
    pcall(function() f:close() end)
    if type(text) ~= "string" or text == settingsText then return nil end
    settingsText = text
    local value = nil
    for line in text:gmatch("[^\r\n]+") do
        local k, v = line:match("^%s*(%a+)%s*=%s*(%-?%d+)")
        if k == "Levels" then value = tonumber(v) end
    end
    if value == nil then return nil end
    value = value >= 1 and 1 or 0
    if value == levelsOn then return nil end
    levelsOn = value
    return value
end

readLevels()

local function try(f, ...)
    local ok, a, b = pcall(f, ...)
    if ok then return a, b end
    return nil
end

local function live(o)
    if o == nil then return false end
    local ok, v = pcall(function() return o:IsValid() end)
    return ok and v == true
end

-- UEHelpers в UE4SS не глобальный, его подключают модулем. Без библиотеки текста
-- не собрать FText, а прямое присваивание FText UE4SS не переживает.
local UEHelpers = nil
do
    local ok, m = pcall(require, "UEHelpers")
    if ok and type(m) == "table" then UEHelpers = m end
end

-- Объект обязан быть ЖИВЫМ: pcall возвращает ok=true и когда функция отдала nil,
-- а вызов метода на пустом объекте — это уже не ошибка Lua, а падение игры,
-- которое pcall не ловит. Проверено падением: EXCEPTION_ACCESS_VIOLATION 0x70.
local function textLib()
    if UEHelpers and UEHelpers.GetKismetTextLibrary then
        local ok, l = pcall(UEHelpers.GetKismetTextLibrary)
        if ok and live(l) then return l end
    end
    local ok, l = pcall(StaticFindObject, "/Script/Engine.Default__KismetTextLibrary")
    if ok and live(l) then return l end
    return nil
end

local function trim(s) return (s:gsub("^%s+", ""):gsub("%s+$", "")) end

-- Суффикс подбираем по самому тексту: с кириллицей это русская сборка. Культура игры
-- для этого не годится — русификатор подменяет en, культура остаётся английской.
local function isCyrillic(s)
    -- Кириллица в UTF-8 начинается с байта 208 или 209. Проверяем побайтово, а не
    -- шаблоном: шаблон с числовыми экранами слишком легко испортить при правке файла.
    for i = 1, #s do
        local b = s:byte(i)
        if b == 208 or b == 209 then return true end
    end
    return false
end

local function suffix(text, lo, hi)
    if isCyrillic(text) then
        return string.format(" (%d%s%d ур.)", lo, DASH, hi)
    end
    return string.format(" (Lvl %d%s%d)", lo, DASH, hi)
end

-- Ищем диапазон «число-тире-число» где угодно в строке: скобка перед числом стоит
-- не всегда — у русской подписи это «(17–25 ур.)», у остальных «(Lvl 17–25)».
local function already(text)
    return text:find("%d+" .. DASH .. "%d+") ~= nil
end

-- Текст берём чем получится: у блюпринтового виджета может не быть GetText,
-- тогда читаем свойство Text, а если и его нет — подвиджет с подписью.
local function textOf(w)
    local t = try(function() return w:GetText():ToString() end)
    if t ~= nil and t ~= "" then return t end
    t = try(function() return w.Text:ToString() end)
    if t ~= nil and t ~= "" then return t end
    for _, field in ipairs({ "Label", "Outline", "NameLabel" }) do
        local sub = try(function() return w[field] end)
        if live(sub) then                     -- звать метод на мёртвом объекте нельзя
            local s = try(function() return sub:GetText():ToString() end)
            if s ~= nil and s ~= "" then return s end
        end
    end
    return nil
end

-- Ставим текст и на сам виджет, и на Label с Outline: подпись хранится в двух копиях,
-- вторая рисует светлую обводку. Поменяешь одну — обводка разъедется.
local setting = false          -- пока ставим текст, хук на SetText игнорируем

local function setText(w, s)
    local lib = textLib()
    if lib == nil then log("библиотека текста недоступна"); return false end
    local txt = try(function() return lib:Conv_StringToText(s) end)
    if txt == nil then return false end
    local done = false
    setting = true
    if try(function() w:SetText(txt); return true end) then done = true end
    for _, field in ipairs({ "Label", "Outline", "NameLabel" }) do
        local sub = try(function() return w[field] end)
        if live(sub) and try(function() sub:SetText(txt); return true end) then done = true end
    end
    setting = false
    return done
end

-- Название -> диапазон. Строится из вшитых списков, БЕЗ обращений к движку.
--
-- Раньше здесь спрашивалось у игры через UKismetTextLibrary::TextFromStringTable —
-- и это уронило игру: EXCEPTION_ACCESS_VIOLATION при чтении 0x70, лог обрывался ровно
-- на этом месте. Такое падение происходит в нативном коде, и pcall его НЕ ловит.
-- Названия и так известны точно (сняты из строковой таблицы офлайн и сверены с
-- переводом побайтово), поэтому лишний вызов в движок здесь просто не нужен.
--
-- Новый язык добавляется в таблицу NAMES: название -> ключ владения.
-- Проще пересобрать её gen_region_names.py из локализаций игры.
local index = nil
local function buildIndex()
    local idx, n = {}, 0
    for name, key in pairs(NAMES) do
        local lv = LEVELS[key]
        if lv then idx[name] = lv; n = n + 1 end
    end
    log("названий в таблице мода: " .. n)
    return n > 0 and idx or nil
end

local stats = { runs = 0, labeled = 0, missed = 0 }
local seen = ""

--- Диагностика подёргиваний: проход, не нашедший меток, раньше молчал, и было
--- не видно, что он вообще случился. Каждый проход это два FindAllOf, то есть
--- полный обход массива объектов — за него и платим фризами.
local satisfied = false
local passLog = 0
local function pass()
    if levelsOn ~= 1 then return false end
    stats.runs = stats.runs + 1
    passLog = passLog + 1
    if passLog <= 40 then
        log(string.format("проход #%d (обход объектов)", stats.runs))
    end
    -- Пока карта не открыта, меток нет; второй поиск в этом случае лишний,
    -- а FindAllOf — полный обход массива объектов, за него и платим фризами.
    local regions   = FindAllOf(REGION_CLASS) or {}
    local districts = (#regions > 0) and (FindAllOf(DISTRICT_CLASS) or {}) or {}

    local now = string.format("%d/%d", #regions, #districts)
    if now ~= seen then
        seen = now
        log(string.format("меток владений %d, районов %d", #regions, #districts))
    end
    if #regions == 0 and #districts == 0 then return false end

    if index == nil then
        index = buildIndex()
        if index == nil then log("строковая таблица недоступна"); return false end
    end

    local n, miss = 0, 0
    for _, list in ipairs({ regions, districts }) do
        for _, w in ipairs(list) do
            if live(w) then
                local t = textOf(w)
                if t ~= nil and t ~= "" and not already(t) then
                    local lv = index[trim(t)]
                    if lv ~= nil then
                        if setText(w, t .. suffix(t, lv[1], lv[2])) then
                            n = n + 1
                            if VERBOSE then
                                log(string.format("%s -> %d-%d", t, lv[1], lv[2]))
                            end
                        else
                            log("текст не встал: " .. t)
                        end
                    else
                        miss = miss + 1
                        if VERBOSE then log("нет в таблице: " .. t) end
                    end
                end
            end
        end
    end
    stats.labeled = stats.labeled + n
    stats.missed = stats.missed + miss
    if n > 0 or miss > 0 then log(string.format("подписано %d, не найдено %d", n, miss)) end
    -- Работа кончилась: подписывать нечего и ничего не потерялось. Дальше обходы
    -- массива объектов — чистая трата, а игрок платит за них подёргиваниями.
    -- Снова включимся, только если игра начнёт наполнять метки заново.
    if n == 0 and miss == 0 then
        if not satisfied then log("все метки подписаны, обходы останавливаю") end
        satisfied = true
    end
    return n > 0
end

-- ПРОХОД ПО СОБЫТИЮ, А НЕ ПО ТАЙМЕРУ.
--
-- Периодического опроса здесь больше нет вовсе. Он был подстраховкой на случай, если
-- хук не сработает, но обходился игроку слишком дорого: пока карта не открыта, опрос
-- крутится всю сессию, а FindAllOf — полный обход массива объектов. Игрок это видит
-- как подёргивание ровно с периодом опроса.
--
-- Вместо него: хук на метке владения срабатывает, когда игра наполняет карту, и мы
-- один раз проходим по всем меткам. Так добираются районы — их собственный хук
-- зарегистрирован, но не вызывается (проверено по логу: владения подписал хук,
-- а девять районов пришлось доделывать проходом).
-- Проходов несколько: метки районов игра наполняет позже меток владений, и один
-- проход через 400 мс их не застаёт — Окраины Свартрау так и оставались без подписи.
-- Это не опрос: серия запускается по событию и заканчивается, фонового тика нет.
local SWEEPS = { 400, 1200, 2500 }
local sweepPending = false
local sweepLog = 0
local function sweepSoon(who)
    if satisfied then return end             -- подписывать больше нечего
    if sweepPending then return end
    sweepPending = true
    sweepLog = sweepLog + 1
    if sweepLog <= 20 then
        log("серия проходов запущена, повод: " .. tostring(who or "?"))
    end
    for _, ms in ipairs(SWEEPS) do
        ExecuteWithDelay(ms, function()
            ExecuteInGameThread(function() pcall(pass) end)
        end)
    end
    ExecuteWithDelay(SWEEPS[#SWEEPS] + 500, function() sweepPending = false end)
end

-- NotifyOnNewObject здесь не используется намеренно: в этой игре он на виджеты
-- регистрируется, но не вызывается ни разу. Проверено и на метках карты, и на плашке.

-- ПЛАШКА В МИРЕ. Показывается на пару секунд, текст ей ставят снаружи.
--
-- NotifyOnNewObject на её класс РЕГИСТРИРУЕТСЯ, но не срабатывает ни разу — ровно как
-- и на метки карты (проверено по логу дважды). В этой игре на уведомления о виджетах
-- полагаться нельзя, нужен поиск.
--
-- Поиск FindAllOf дорогой (полный обход массива объектов) и раз в секунду давал фризы,
-- поэтому: ищем редко и только пока ссылки нет; найденную ссылку держим и дальше лишь
-- читаем у неё одно поле — это дёшево.
local unknown = {}          -- про какие строки уже ругались в лог

local function labelOne(w)
    if levelsOn ~= 1 then return false end
    if not live(w) then return false end
    local t = textOf(w)
    if t == nil or t == "" or already(t) then return false end
    if index == nil then index = buildIndex() end
    if index == nil then return false end
    local lv = index[trim(t)]
    if lv == nil then
        -- плашка показывает и задания тоже; ругаемся по одному разу на строку
        if VERBOSE and not unknown[t] then
            unknown[t] = true
            log("плашка, нет в таблице: " .. t)
        end
        return false
    end
    if setText(w, t .. suffix(t, lv[1], lv[2])) then
        stats.labeled = stats.labeled + 1
        if VERBOSE then log("по хуку: " .. t) end
        return true
    end
    return false
end

-- Опроса для плашки больше нет: её ловит хук на ShowRegionNotification (ниже).
-- Раньше здесь искался виджет раз в секунду, и это давало микрофризы.

-- ХУК НА ПОКАЗ ПЛАШКИ. Опрос для неё плохой инструмент: она живёт пару секунд, а
-- искать её каждую секунду — это фризы. У виджета есть своя функция показа, вешаемся
-- на неё: момент известен точно, поиска не нужно вовсе.
local MAP_BP    = "/Game/_Dawnwalker/UI/_Unified/GameHub/Map/"
local BANNER_BP = "/Game/_Dawnwalker/UI/_Unified/HUD/Notifications/" ..
    "WBP_NotificationPanel_QuestUpdate.WBP_NotificationPanel_QuestUpdate_C"

-- Метки карты тоже ловим хуком, а не опросом: пока игрок не открыл карту, опрос
-- крутился впустую и давал подёргивания. У обоих виджетов метки есть своя SetText.
-- ВНИМАНИЕ: хук на SetText самой метки РЕГИСТРИРУЕТСЯ, но не вызывается — игра ставит
-- текст меткам не через него. Проверено по логу: хук стоит, а проход ни разу не запускался.
-- Поэтому событие берём у самой карты: её граф и функция, которую она зовёт для каждой метки.
local MAP_WIDGET = MAP_BP .. "WBP_Map.WBP_Map_C"
-- ГРАФ КАРТЫ БОЛЬШЕ НЕ ТРОГАЕМ. Хук на ExecuteUbergraph_WBP_Map — это хук на
-- весь блюпринт карты целиком: он зовётся на каждое событие виджета, сотни раз
-- за кадр, и вызывает сам себя. При открытии карты игра падала с чтением адреса
-- 0xffffffffffffffff, а в стеке была тройная вложенность внутри UE4SS.
-- Вместо графа берём точную функцию: WBP_Map_C:CreateLabels — она и создаёт
-- подписи, то есть ровно наше событие, и зовётся один раз на построение.
-- Имя найдено в таблице имён самого WBP_Map, не придумано.
-- ХУК НА CreateLabels УБРАН, И ЭТО ВАЖНО.
-- Я поставил его вместо опасного ExecuteUbergraph_WBP_Map, взяв имя из таблицы
-- имён WBP_Map. Имя там есть, но UFunction'ом не является: хук не встал ни
-- разу, в логе нет ни строки «хук поставлен: карта: подписи», ни записи
-- RegisterHook. Из-за этого installHooks вечно возвращал «один не встал», и
-- hookPoll перезапускался каждые две секунды целый час, обходя на каждом заходе
-- весь массив объектов игры. Игрок видел резкий рывок камеры раз в пару секунд.
--
-- Третий хук и не нужен: серию проходов запускает ShouldFlipLabelHorizontaly,
-- в логе это видно строкой «серия проходов запущена, повод: карта: метка».
--
-- УРОК: имя в таблице имён ассета НЕ значит, что это функция, которую можно
-- хукнуть. Проверять по строке RegisterHook в логе, а не по факту, что имя есть.
local HOOKS = {
    { "/Script/DogwoodUI.MapWidget:CreateLabels",      "карта: метка",  true },
    { BANNER_BP .. ":ShowRegionNotification",           "плашка в мире", false },
}
local hooked = {}

local function onWidget(ctx, sweep, who)
    if setting then return end               -- это наша же правка, не зацикливаемся
    if sweep then
        -- Граф карты зовётся часто, поэтому здесь только отметка: сама серия проходов
        -- защищена от повторного запуска и заканчивается сама.
        sweepSoon(who)
        return
    end
    local ok, w = pcall(function() return ctx:get() end)
    if not ok or not live(w) then return end
    -- Игра наполняет метки заново (новый экземпляр карты, смена языка) —
    -- значит работа появилась, и обходы снова нужны.
    satisfied = false
    -- Текст плашке ставят ВНУТРИ самой функции, до нашего хука его ещё нет,
    -- поэтому пробуем не сразу и несколько раз. Замер в игре показал: подпись
    -- встаёт на первой же попытке, а через 60 мс на плашке уже
    -- «Кабаний хребет (22-30 ур.)». Остальные попытки — страховка на случай,
    -- если игра поставит текст позже.
    for _, ms in ipairs({ 1, 60, 150, 350, 800 }) do
        ExecuteWithDelay(ms, function()
            ExecuteInGameThread(function() pcall(labelOne, w) end)
        end)
    end
end

--- Класс плашки подгружается лениво: пока игра его не тронула, хук на него
--- не встаёт, и уровни во всплывающей плашке не появляются вовсе. Подгружаем
--- сами — путь пакета это всё до первой точки в пути класса.
-- ПОПЫТОК ВОСЕМЬ, А НЕ ОДНА. Прежняя версия помечала путь как «уже пробовали»
-- после первого раза, и единственная попытка приходилась на момент, когда класса
-- в памяти ещё нет. Из-за этого хук на плашку ждал, пока игра загрузит класс
-- сама, — по логу это заняло 46 секунд, и первая плашка после загрузки
-- сохранения оставалась без подписи.
--
-- Честно: LoadAsset в этой сборке UE4SS может и вовсе не работать (проверено на
-- своих ассетах — молчит). Повторы дешёвы и вреда не несут, но если класс так и
-- не подгружается, помогает вторая правка — частая лестница задержек ниже.
local asked = {}
local ENSURE_TRIES = 8

local function ensureLoaded(path)
    if type(LoadAsset) ~= "function" then return end
    local n = asked[path] or 0
    if n >= ENSURE_TRIES then return end
    asked[path] = n + 1
    local package = path:match("^(.-)%.")
    if package then pcall(LoadAsset, package) end
end

local function installHooks()
    local left = 0
    for i, h in ipairs(HOOKS) do
        if not hooked[i] then
            local sweep, name = h[3], h[2]
            ensureLoaded(h[1])
            local ok, pre = pcall(RegisterHook, h[1],
                function(ctx) return onWidget(ctx, sweep, name) end)
            if ok and pre then
                hooked[i] = true
                log("хук поставлен: " .. h[2])
            else
                left = left + 1
            end
        end
    end
    return left
end

--- Игрок в мире? В главном меню классов интерфейса ещё нет, и вешать хуки
--- бессмысленно. Проверка дешёвая: контроллер и его пешка, без обхода объектов.
-- PATCH v2 "boot-safe" (2026-12-12, Vibe pour Julien) : avant, la verification
-- cherchait le controleur depuis le fil du mod (FindAllOf complet via
-- UEHelpers), en course avec le fil du jeu qui cree les objets au demarrage ;
-- lire un objet a moitie construit crashe nativement (lecture a 0x70, pcall
-- ne l'attrape pas). Maintenant le balayage est fait par le fil du jeu
-- (ExecuteInGameThread), l'interrogation lit seulement le resultat.
-- Comportement des etiquettes : inchange.
local pcSeen = false

local function probeInGame()          -- tourne dans le fil du jeu
    local pc = nil
    pcall(function() pc = FindFirstOf("PlayerController") end)
    if not live(pc) then pcSeen = false; return end
    local pawn = nil
    pcall(function() pawn = pc.Pawn end)
    pcSeen = live(pawn)
end

local function inGame()              -- fil du mod : lit le dernier resultat
    return pcSeen
end


-- Раньше мод пробовал вешать хуки от самого старта и сдавался через две минуты.
-- Если игру оставили в меню, эти две минуты истекали впустую, и хук на плашку
-- не вставал уже никогда — уровни во всплывающей плашке не появлялись всю
-- сессию. Теперь ждём загрузки сохранения и только потом вешаем.
-- ПРЕДЕЛ ПОПЫТОК 60, А НЕ 1800. Час фонового опроса — сама по себе ошибка,
-- даже если каждый заход дешёвый: если за две минуты после загрузки сохранения
-- хук не встал, он не встанет и за час, а игрок всё это время платит.
-- ЛЕСТНИЦА ЗАДЕРЖЕК, ЧАСТАЯ В НАЧАЛЕ. Класс плашки игра грузит лениво, и важно
-- поймать момент его появления быстро: пока мы ждём две секунды, плашка успевает
-- показаться и уйти без подписи. Первые заходы идут через 100, 200, 400, 800 и
-- 1500 мс, дальше по две секунды.
--
-- Постоянной цены у этого нет: опрос прекращается, как только все хуки на месте.
local HOOK_LADDER = { 100, 200, 400, 800, 1500 }
local HOOK_TRIES_MAX = 60
local hookTries = 0
local waitLogged = false

local function nextDelay()
    return HOOK_LADDER[hookTries] or 2000
end

local function hookPoll()
    hookTries = hookTries + 1
    ExecuteInGameThread(probeInGame)   -- PATCH v2 : verification dans le fil du jeu
    if not inGame() then
        if not waitLogged then
            waitLogged = true
            log("жду загрузки сохранения, до этого хуки не вешаю")
        end
        if hookTries < HOOK_TRIES_MAX then
            ExecuteWithDelay(nextDelay(), hookPoll)
        else
            log("сохранение так и не загрузилось, опрос прекращаю")
        end
        return
    end
    local left = installHooks()
    if left == 0 then
        log(("все хуки на месте с %d-й попытки, опрос прекращаю"):format(hookTries))
    elseif hookTries < HOOK_TRIES_MAX then
        ExecuteWithDelay(nextDelay(), hookPoll)
    else
        for i, h in ipairs(HOOKS) do
            if not hooked[i] then log("хук так и не встал: " .. h[2]) end
        end
        log("попытки исчерпаны, опрос прекращаю")
    end
end
if levelsOn == 1 then hookPoll() end

RegisterConsoleCommandHandler("regionlevels", function()
    index = nil                       -- перечитать названия: язык мог смениться
    ExecuteInGameThread(function()
        pcall(pass)
        log(string.format("проходов %d, подписано %d, не найдено %d",
            stats.runs, stats.labeled, stats.missed))
    end)
    return true
end)


-- ВЫКЛЮЧАТЕЛЬ В МЕНЮ. Уведомления меню настроек до мода не доходят (проверено
-- на мини-карте), поэтому раз в пять секунд читаем файл и сравниваем его с
-- прошлым содержимым. Чтение идёт в потоке мода, а всё, что трогает виджеты, —
-- через игровой поток.
local function strip()
    local regions   = FindAllOf(REGION_CLASS) or {}
    local districts = (#regions > 0) and (FindAllOf(DISTRICT_CLASS) or {}) or {}
    local n = 0
    for _, list in ipairs({ regions, districts }) do
        for _, w in ipairs(list) do
            if live(w) then
                local t = textOf(w)
                if t ~= nil and t ~= "" and already(t) then
                    local base = t:gsub("%s*%(Lvl %d+" .. DASH .. "%d+%)%s*$", "")
                    base = base:gsub("%s*%(%d+" .. DASH .. "%d+ ур%.%)%s*$", "")
                    if base ~= t and setText(w, base) then n = n + 1 end
                end
            end
        end
    end
    if n > 0 then log(("подписи сняты: %d"):format(n)) end
end

local function watchSettings()
    local changed = readLevels()
    if changed ~= nil then
        log("уровни регионов: " .. (changed == 1 and "включены" or "выключены"))
        if changed == 1 then
            satisfied = false
            if hookTries == 0 then hookPoll() else ExecuteInGameThread(function() pcall(pass) end) end
        else
            ExecuteInGameThread(function() pcall(strip) end)
        end
    end
    ExecuteWithDelay(5000, watchSettings)
end

ExecuteWithDelay(5000, watchSettings)

log(("loaded, уровни %s. Open the map; console command \"regionlevels\" re-applies.")
    :format(levelsOn == 1 and "включены" or "выключены"))
