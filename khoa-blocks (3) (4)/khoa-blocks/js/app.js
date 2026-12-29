const I18N = {
vi: {
    app:"Khoa Blocks", guest:"Khách", login:"Đăng nhập", register:"Đăng ký", logout:"Đăng xuất",
    username:"Tên tài khoản", password:"Mật khẩu", cancel:"Hủy", confirmBtn:"Xác nhận",
    userExists:"Tài khoản này đã tồn tại.", registerOk:"✓ Đăng ký thành công!",
    loginOk:"✓ Đăng nhập thành công!", loginFail:"Sai tên tài khoản hoặc mật khẩu.",
    logoutOk:"✓ Đã đăng xuất.", projects:"Projects & Chia sẻ", projectsHeading:"Project của bạn",
    save:"Lưu", downloadXml:"Tải XML", clear:"Xóa", run:"▶ CHẠY CODE",
    workspace:"WORKSPACE / KHU VỰC LẬP TRÌNH", outputTitle:"▶ OUTPUT / KẾT QUẢ",
    codeTitle:"〈/〉 CODE OUTPUT", ready:"Sẵn sàng chạy chương trình...",
    empty:"Chưa có khối lệnh để chạy!", noPrint:"✓ Chương trình đã chạy xong (không có lệnh in ra).",
    done:"✓ Chương trình đã chạy xong.", xmlSaved:"✓ Đã tải file XML về máy.",
    cleared:"Workspace đã được xóa.", confirm:"Bạn có chắc muốn xóa toàn bộ khối lệnh?",
    running:"● ĐANG CHẠY", success:"● THÀNH CÔNG", error:"● LỖI",
    logic:"Logic", loops:"Vòng lặp", math:"Toán học", text:"Văn bản",
    variables:"Biến", lists:"Danh sách", functions:"Hàm", colours:"Màu sắc",
    random:"màu bất kỳ", rgb:"tạo màu từ đỏ %1 xanh lá %2 xanh dương %3",
    blend:"pha màu 1 %1 màu 2 %2 tỉ lệ %3", blocklyMsg:"vi"
},
en: {
    app:"Khoa Blocks", guest:"Guest", login:"Log in", register:"Sign up", logout:"Log out",
    username:"Username", password:"Password", cancel:"Cancel", confirmBtn:"Confirm",
    userExists:"This account already exists.", registerOk:"✓ Registered successfully!",
    loginOk:"✓ Logged in successfully!", loginFail:"Invalid username or password.",
    logoutOk:"✓ Logged out.", projects:"Projects & Share", projectsHeading:"Your Projects",
    save:"Save", downloadXml:"Download XML", clear:"Clear", run:"▶ RUN CODE",
    workspace:"WORKSPACE / PROGRAMMING AREA", outputTitle:"▶ OUTPUT / RESULTS",
    codeTitle:"〈/〉 CODE OUTPUT", ready:"Ready to run your program...",
    empty:"There are no blocks to run!", noPrint:"✓ Program finished (no printed output).",
    done:"✓ Program finished.", xmlSaved:"✓ Downloaded XML file.",
    cleared:"Workspace cleared.", confirm:"Are you sure you want to clear all blocks?",
    running:"● RUNNING", success:"● SUCCESS", error:"● ERROR",
    logic:"Logic", loops:"Loops", math:"Math", text:"Text",
    variables:"Variables", lists:"Lists", functions:"Functions", colours:"Colours",
    random:"random colour", rgb:"create colour from red %1 green %2 blue %3",
    blend:"blend colour 1 %1 colour 2 %2 ratio %3", blocklyMsg:"en"
},
es: {
    app:"Khoa Blocks", guest:"Invitado", login:"Iniciar sesión", register:"Registrarse", logout:"Cerrar sesión",
    username:"Usuario", password:"Contraseña", cancel:"Cancelar", confirmBtn:"Confirmar",
    userExists:"Esta cuenta ya existe.", registerOk:"✓ ¡Registro correcto!",
    loginOk:"✓ ¡Sesión iniciada!", loginFail:"Usuario o contraseña incorrectos.",
    logoutOk:"✓ Sesión cerrada.", projects:"Proyectos y compartir", projectsHeading:"Tus proyectos",
    save:"Guardar", downloadXml:"Descargar XML", clear:"Borrar", run:"▶ EJECUTAR",
    workspace:"ESPACIO DE TRABAJO / PROGRAMACIÓN", outputTitle:"▶ SALIDA / RESULTADOS",
    codeTitle:"〈/〉 CÓDIGO", ready:"Listo para ejecutar el programa...",
    empty:"¡No hay bloques para ejecutar!", noPrint:"✓ Programa terminado (sin salida).",
    done:"✓ Programa terminado.", xmlSaved:"✓ Archivo XML descargado.",
    cleared:"Espacio de trabajo borrado.", confirm:"¿Seguro que quieres borrar todos los bloques?",
    running:"● EJECUTANDO", success:"● CORRECTO", error:"● ERROR",
    logic:"Lógica", loops:"Bucles", math:"Matemáticas", text:"Texto",
    variables:"Variables", lists:"Listas", functions:"Funciones", colours:"Colores",
    random:"color aleatorio", rgb:"crear color con rojo %1 verde %2 azul %3",
    blend:"mezclar color 1 %1 color 2 %2 proporción %3", blocklyMsg:"es"
},
"zh-hans": {
    app:"Khoa Blocks", guest:"访客", login:"登录", register:"注册", logout:"退出",
    username:"用户名", password:"密码", cancel:"取消", confirmBtn:"确认",
    userExists:"该账号已存在。", registerOk:"✓ 注册成功！",
    loginOk:"✓ 登录成功！", loginFail:"用户名或密码错误。",
    logoutOk:"✓ 已退出登录。", projects:"项目与分享", projectsHeading:"你的项目",
    save:"保存", downloadXml:"下载 XML", clear:"清除", run:"▶ 运行代码",
    workspace:"工作区 / 编程区域", outputTitle:"▶ 输出 / 运行结果",
    codeTitle:"〈/〉 代码输出", ready:"准备运行程序...",
    empty:"没有可运行的代码块！", noPrint:"✓ 程序运行完成（没有打印输出）。",
    done:"✓ 程序运行完成。", xmlSaved:"✓ 已下载 XML 文件。",
    cleared:"工作区已清空。", confirm:"确定要清除所有代码块吗？",
    running:"● 正在运行", success:"● 成功", error:"● 错误",
    logic:"逻辑", loops:"循环", math:"数学", text:"文本",
    variables:"变量", lists:"列表", functions:"函数", colours:"颜色",
    random:"随机颜色", rgb:"用红色 %1 绿色 %2 蓝色 %3 创建颜色",
    blend:"混合颜色 1 %1 颜色 2 %2 比例 %3", blocklyMsg:"zh-hans"
}
};

const CDN_LIST = [
    "https://unpkg.com/blockly@11.2.2/",
    "https://cdn.jsdelivr.net/npm/blockly@11.2.2/"
];
let activeCdnBase = CDN_LIST[0];

const AUTH_KEY = "blocklyCurrentUser";
const USERS_KEY = "blocklyUsers";
const PROJECTS_MAP_KEY = "blocklyProjectsByUser";
const PROFILE_MAP_KEY = "blocklyProfilesByUser";
const SHARED_LIST_KEY = "blocklySharedProjects";
const FOLLOWS_MAP_KEY = "blocklyFollowsByUser";
const CLASSES_KEY = "blocklyClassrooms";
const INBOX_KEY = "blocklyClassInbox";

// Supabase project configuration. Publishable key is safe for browser use;
// never put a service_role/secret key in this file.
const SUPABASE_URL = "https://jjcowcsmtmahxgpyffbm.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_zotciAp55L0E8p1kYk-ypQ_kS1UyqRc";
let supabaseClient = null;
let supabaseReady = false;
let authStateChanging = false;

let currentLang = "vi";
let workspace = null;
let generators = {};
let selectedFormat = "blocks";
let authMode = "login";
let activeProjectId = null;
let inspectedSharedId = null;
let inspectedProfileUser = null;
let currentViewName = "workspace";
const loadedMsgLangs = new Set();

function t(key) {
    return I18N[currentLang]?.[key] ?? I18N.vi[key] ?? key;
}

function getCurrentUser() { return localStorage.getItem(AUTH_KEY) || ""; }
function getProjectsMap() { return JSON.parse(localStorage.getItem(PROJECTS_MAP_KEY) || "{}"); }
function setProjectsMap(map) { localStorage.setItem(PROJECTS_MAP_KEY, JSON.stringify(map)); }
function getProfileMap() { return JSON.parse(localStorage.getItem(PROFILE_MAP_KEY) || "{}"); }
function setProfileMap(map) { localStorage.setItem(PROFILE_MAP_KEY, JSON.stringify(map)); }
function getSharedList() { return JSON.parse(localStorage.getItem(SHARED_LIST_KEY) || "[]"); }
function setSharedList(list) { localStorage.setItem(SHARED_LIST_KEY, JSON.stringify(list)); }
function getFollowsMap() { return JSON.parse(localStorage.getItem(FOLLOWS_MAP_KEY) || "{}"); }
function setFollowsMap(map) { localStorage.setItem(FOLLOWS_MAP_KEY, JSON.stringify(map)); }
function getClassrooms() { return JSON.parse(localStorage.getItem(CLASSES_KEY) || "[]"); }
function setClassrooms(list) { localStorage.setItem(CLASSES_KEY, JSON.stringify(list)); }
function getClassInbox() { return JSON.parse(localStorage.getItem(INBOX_KEY) || "{}"); }
function setClassInbox(map) { localStorage.setItem(INBOX_KEY, JSON.stringify(map)); }

function getFollowingList(username) {
    if (!username || username === "guest") return [];
    return getFollowsMap()[username] || [];
}

function getFollowerCount(targetUsername) {
    if (!targetUsername || targetUsername === "guest") return 0;
    const map = getFollowsMap();
    return Object.values(map).filter(list => Array.isArray(list) && list.includes(targetUsername)).length;
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderAvatar(avatarSrc, size = 36) {
    if (avatarSrc && (avatarSrc.startsWith("data:image/") || avatarSrc.startsWith("http"))) {
        return `<img src="${escapeHtml(avatarSrc)}" alt="Avatar" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:1px solid #4d678c;flex:none;">`;
    }
    return `<span style="width:${size}px;height:${size}px;border-radius:50%;background:#22334b;display:inline-grid;place-items:center;font-size:${Math.round(size * 0.5)}px;flex:none;">👤</span>`;
}

function triggerAvatarUpload() {
    const input = document.getElementById("avatarFileInput");
    if (input) {
        input.value = "";
        input.click();
    }
}

function handleAvatarFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 500 * 1024) {
        alert("Ảnh quá lớn, vui lòng chọn ảnh dưới 500KB.");
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        const result = String(reader.result || "");
        if (!result.startsWith("data:image/")) return;
        const user = getCurrentUser() || "guest";
        const current = getCurrentProfile();
        const map = getProfileMap();
        map[user] = { ...current, avatar: result };
        setProfileMap(map);
        renderAuthUI();
        renderProfileBox();
        renderViewedProfileBox();
        renderSharedList();
        renderSharedDetail();
    };
    reader.readAsDataURL(file);
}

function removeAvatar() {
    const user = getCurrentUser() || "guest";
    const current = getCurrentProfile();
    const map = getProfileMap();
    map[user] = { ...current, avatar: "" };
    setProfileMap(map);
    renderAuthUI();
    renderProfileBox();
    renderViewedProfileBox();
    renderSharedList();
    renderSharedDetail();
}

function toggleFollowUser(targetUsername) {
    const me = getCurrentUser();
    if (!me) {
        alert("Chỉ những người đã tạo tài khoản và đăng nhập mới có thể follow.");
        openAuthModal("login");
        return;
    }
    if (!targetUsername || targetUsername === "guest" || targetUsername === me) return;

    const map = getFollowsMap();
    const mine = new Set(map[me] || []);
    if (mine.has(targetUsername)) mine.delete(targetUsername);
    else mine.add(targetUsername);
    map[me] = Array.from(mine);
    setFollowsMap(map);

    renderProfileBox();
    renderViewedProfileBox();
    renderSharedList();
    renderSharedDetail();
}

function openUserProfile(targetUsername) {
    if (!targetUsername || targetUsername === "guest") return;
    inspectedProfileUser = targetUsername;
    switchView("projects");
    renderViewedProfileBox();
}

function renderViewedProfileBox() {
    const box = document.getElementById("viewedProfileBox");
    if (!box) return;
    if (!inspectedProfileUser) {
        box.style.display = "none";
        box.innerHTML = "";
        return;
    }
    const profile = getProfileMap()[inspectedProfileUser] || {};
    const displayName = profile.displayName || inspectedProfileUser;
    const bio = profile.bio || "Chưa có mô tả profile.";
    const followers = getFollowerCount(inspectedProfileUser);
    const following = getFollowingList(inspectedProfileUser).length;
    const me = getCurrentUser();
    const isFollowing = me ? getFollowingList(me).includes(inspectedProfileUser) : false;

    const followBtnHtml = me && me !== inspectedProfileUser
        ? `<button class="${isFollowing ? "" : "run"}" onclick="toggleFollowUser('${escapeHtml(inspectedProfileUser)}')">${isFollowing ? "Đang follow" : "Follow"}</button>`
        : "";

    box.style.display = "block";
    box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
            <div class="profile-row">
                ${renderAvatar(profile.avatar, 48)}
                <div class="project-meta">
                    <h4>${escapeHtml(displayName)} <small>(@${escapeHtml(inspectedProfileUser)})</small></h4>
                    <p>${escapeHtml(bio)}</p>
                    <small>Followers: <b>${followers}</b> · Following: <b>${following}</b></small>
                </div>
            </div>
            <div class="project-actions">
                ${followBtnHtml}
                <button onclick="inspectedProfileUser=null;renderViewedProfileBox();">Đóng</button>
            </div>
        </div>
    `;
}

function renderAuthorTrigger(displayName, username) {
    const safeName = escapeHtml(displayName || username || "Người dùng");
    if (username && username !== "guest") {
        const avatar = getProfileMap()[username]?.avatar || "";
        return `<button type="button" class="link-author" onclick="openUserProfile('${escapeHtml(username)}')">${renderAvatar(avatar, 18)}<span>${safeName}</span></button>`;
    }
    return `<span>${safeName}</span>`;
}

function getCurrentProfile() {
    const user = getCurrentUser() || "guest";
    const profile = getProfileMap()[user] || {};
    return {
        displayName: profile.displayName || (user === "guest" ? "Khách" : user),
        bio: profile.bio || "",
        avatar: profile.avatar || ""
    };
}

function editProfile() {
    const user = getCurrentUser() || "guest";
    const current = getCurrentProfile();
    const nextName = prompt("Tên hiển thị:", current.displayName);
    if (nextName === null) return;
    const nextBio = prompt("Giới thiệu ngắn:", current.bio);
    if (nextBio === null) return;

    const map = getProfileMap();
    map[user] = {
        ...current,
        displayName: nextName.trim() || (user === "guest" ? "Khách" : user),
        bio: nextBio.trim()
    };
    setProfileMap(map);
    renderProfileBox();
    renderViewedProfileBox();
}

function renderProfileBox() {
    const box = document.getElementById("profileBox");
    if (!box) return;
    const profile = getCurrentProfile();
    const acc = getCurrentUser();
    const statsHtml = acc
        ? ` · Followers: <b>${getFollowerCount(acc)}</b> · Following: <b>${getFollowingList(acc).length}</b>`
        : "";

    box.innerHTML = `
        <div class="profile-row">
            ${renderAvatar(profile.avatar, 48)}
            <div class="project-meta">
                <h4>${escapeHtml(profile.displayName)}</h4>
                <p>${escapeHtml(profile.bio || "Chưa có mô tả profile.")}</p>
                <small>${acc ? "Tài khoản: " + escapeHtml(acc) : "Đang ở chế độ Khách (chưa tạo tài khoản)"}${statsHtml}</small>
            </div>
        </div>
        <div class="project-actions">
            <button onclick="triggerAvatarUpload()">Đổi ảnh đại diện</button>
            ${profile.avatar ? `<button class="danger" onclick="removeAvatar()">Xóa ảnh</button>` : ""}
            <button onclick="editProfile()">Sửa Profile</button>
        </div>
    `;
}

function findSourceWorkspaceByShareItem(item) {
    const owner = item.authorUsername || "guest";
    const found = (getProjectsMap()[owner] || []).find(p => p.id === item.sourceProjectId);
    return found?.workspace || null;
}

function publishProjectToShare(id) {
    const user = getCurrentUser() || "guest";
    const proj = (getProjectsMap()[user] || []).find(item => item.id === id);
    if (!proj) return;

    const desc = prompt("Mô tả dự án (description):", proj.description || "");
    if (desc === null) return;

    proj.description = desc.trim();
    const map = getProjectsMap();
    setProjectsMap(map);

    const shared = getSharedList();
    const existingIndex = shared.findIndex(s => s.sourceProjectId === proj.id && (s.authorUsername || "guest") === user);
    const metaItem = {
        id: existingIndex >= 0 ? shared[existingIndex].id : ("share_" + Date.now()),
        sourceProjectId: proj.id,
        name: proj.name || "Project",
        description: proj.description || "Không có mô tả.",
        author: getCurrentProfile().displayName,
        authorUsername: user,
        savedAt: new Date().toISOString(),
        comments: existingIndex >= 0 ? (shared[existingIndex].comments || []) : []
    };

    if (existingIndex >= 0) shared[existingIndex] = metaItem;
    else shared.unshift(metaItem);

    setSharedList(shared);
    inspectedSharedId = metaItem.id;
    renderProjectsList();
    renderSharedList();
    renderSharedDetail();
    renderHomeView();
}

function inspectSharedProject(shareId) {
    const item = getSharedList().find(s => s.id === shareId);
    if (!item || !workspace) return;

    const wsData = findSourceWorkspaceByShareItem(item);
    inspectedSharedId = shareId;

    if (wsData) {
        workspace.clear();
        activeProjectId = null;
        Blockly.serialization.workspaces.load(wsData, workspace);
        updateCode();
        switchView("workspace");
        document.getElementById("output").textContent =
            `✓ Đang xem dự án chia sẻ "${item.name}" của ${item.author}.`;
    } else {
        renderSharedDetail();
        alert("Không tìm thấy dữ liệu khối lệnh gốc của dự án này.");
    }
}

function remixSharedProject(shareId) {
    const item = getSharedList().find(s => s.id === shareId);
    if (!item || !workspace) return;

    const wsData = findSourceWorkspaceByShareItem(item);
    if (!wsData) {
        alert("Không thể remix vì thiếu dữ liệu khối lệnh gốc.");
        return;
    }

    const user = getCurrentUser() || "guest";
    const map = getProjectsMap();
    const list = map[user] || [];
    const remixName = `${item.name} (Remix)`;
    const newId = "proj_" + Date.now();

    const copyRecord = {
        id: newId,
        name: remixName,
        description: item.description || "",
        savedAt: new Date().toISOString(),
        language: currentLang,
        workspace: JSON.parse(JSON.stringify(wsData))
    };

    map[user] = [copyRecord, ...list];
    setProjectsMap(map);

    activeProjectId = newId;
    workspace.clear();
    Blockly.serialization.workspaces.load(copyRecord.workspace, workspace);
    updateCode();
    switchView("workspace");
    document.getElementById("output").textContent = `✓ Đã tạo bản sao "${remixName}" vào danh sách project của bạn.`;
}

function addCommentToShared(event, shareId) {
    event.preventDefault();
    const accountUser = getCurrentUser();
    if (!accountUser) {
        alert("Chỉ những người đã tạo tài khoản và đăng nhập mới có thể bình luận.");
        openAuthModal("login");
        return;
    }

    const input = document.getElementById("commentInput_" + shareId);
    const text = (input?.value || "").trim();
    if (!text) return;

    const shared = getSharedList();
    const target = shared.find(s => s.id === shareId);
    if (!target) return;

    target.comments = target.comments || [];
    target.comments.push({
        author: getCurrentProfile().displayName,
        username: accountUser,
        text,
        createdAt: new Date().toISOString()
    });

    setSharedList(shared);
    renderSharedDetail();
    renderSharedList();
}

function renderSharedDetail() {
    const container = document.getElementById("sharedDetailContainer");
    if (!container) return;

    const item = getSharedList().find(s => s.id === inspectedSharedId);
    if (!item) {
        container.innerHTML = "";
        return;
    }

    const accountUser = getCurrentUser();
    const comments = item.comments || [];

    const commentsHtml = comments.length
        ? comments.map(c => `
            <div class="comment-item">
                <div class="profile-title">${renderAuthorTrigger(c.author || c.username, c.username)} <span style="color:#9fb1c7;font-size:12px;">· ${escapeHtml(c.createdAt ? new Date(c.createdAt).toLocaleString("vi-VN") : "")}</span></div>
                <p>${escapeHtml(c.text)}</p>
            </div>
        `).join("")
        : '<div style="font-size:12px;color:#9fb1c7;margin:8px 0;">Chưa có bình luận nào.</div>';

    const commentBoxHtml = accountUser
        ? `
            <form class="comment-form" onsubmit="addCommentToShared(event, '${item.id}')">
                <input type="text" id="commentInput_${item.id}" placeholder="Viết bình luận..." required>
                <button type="submit" class="run">Gửi</button>
            </form>
        `
        : `
            <div style="margin-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span style="font-size:12px;color:#f3b465;">Cần tạo tài khoản / đăng nhập để bình luận.</span>
                <button type="button" onclick="openAuthModal('register')">Đăng ký</button>
                <button type="button" onclick="openAuthModal('login')">Đăng nhập</button>
            </div>
        `;

    container.innerHTML = `
        <div class="shared-detail-box">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <div class="project-meta">
                    <h4>Chi tiết dự án: ${escapeHtml(item.name)}</h4>
                    <div class="profile-title" style="color:#9fb1c7;font-size:12px;">Tác giả: ${renderAuthorTrigger(item.author, item.authorUsername)} <span>· ${escapeHtml(item.savedAt ? new Date(item.savedAt).toLocaleString("vi-VN") : "")}</span></div>
                    <p><strong>Description:</strong> ${escapeHtml(item.description || "Không có mô tả.")}</p>
                </div>
                <div class="project-actions">
                    <button class="run" onclick="inspectSharedProject('${item.id}')">Xem bên trong</button>
                    <button onclick="remixSharedProject('${item.id}')">Remix</button>
                </div>
            </div>
            <hr style="border:0;border-top:1px solid #2b3d57;margin:14px 0;">
            <strong style="font-size:13px;">Bình luận (${comments.length})</strong>
            <div class="comment-list">${commentsHtml}</div>
            ${commentBoxHtml}
        </div>
    `;
}

function renderSharedList() {
    const container = document.getElementById("sharedListContainer");
    if (!container) return;

    const list = getSharedList();
    if (!list.length) {
        container.innerHTML = '<div class="empty-box">Chưa có dự án nào được chia sẻ. Bấm <b>Chia sẻ</b> ở project của bạn để đăng lên đây.</div>';
        return;
    }

    container.innerHTML = list.map(item => {
        const followers = getFollowerCount(item.authorUsername);
        const followerText = item.authorUsername && item.authorUsername !== "guest" ? ` · ${followers} followers` : "";
        return `
            <div class="project-card">
                <div class="project-meta">
                    <h4>${escapeHtml(item.name || "Project")}</h4>
                    <p>${escapeHtml(item.description || "Không có mô tả.")}</p>
                    <div class="profile-title" style="color:#9fb1c7;font-size:12px;">Bởi: ${renderAuthorTrigger(item.author, item.authorUsername)}<span>${escapeHtml(followerText)} · ${(item.comments || []).length} bình luận</span></div>
                </div>
                <div class="project-actions">
                    <button class="run" onclick="inspectSharedProject('${item.id}')">Xem bên trong</button>
                    <button onclick="remixSharedProject('${item.id}')">Remix</button>
                    <button onclick="inspectedSharedId='${item.id}';renderSharedDetail();">Bình luận</button>
                </div>
            </div>
        `;
    }).join("");
}

function renderHomeView() {
    const listEl = document.getElementById("homeProjectList");
    if (!listEl) return;

    const q = (document.getElementById("homeSearch")?.value || "").trim().toLowerCase();
    const filter = document.getElementById("homeFilter")?.value || "all";
    const me = getCurrentUser() || "guest";
    const mine = (getProjectsMap()[me] || []).map(p => ({
        id: p.id,
        name: p.name || "Project",
        description: p.description || "Chưa có mô tả.",
        author: getCurrentProfile().displayName,
        type: "mine",
        savedAt: p.savedAt || ""
    }));
    const shared = getSharedList().map(s => ({
        id: s.id,
        name: s.name || "Project chia sẻ",
        description: s.description || "Không có mô tả.",
        author: s.author || s.authorUsername || "Người dùng",
        type: "shared",
        commentsCount: (s.comments || []).length
    }));

    const merged = [...shared, ...mine].filter(item => {
        const okType = filter === "all" || item.type === filter;
        const okText = !q ||
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.author.toLowerCase().includes(q);
        return okType && okText;
    });

    if (!merged.length) {
        listEl.innerHTML = '<div class="empty-box">Không có project nào phù hợp.</div>';
        return;
    }

    listEl.innerHTML = merged.map(item => {
        const actionBtn = item.type === "shared"
            ? `<button class="run" onclick="inspectSharedProject('${escapeHtml(item.id)}')">Mở trong Studio</button>`
            : `<button class="run" onclick="openProjectById('${escapeHtml(item.id)}')">Mở</button>`;
        const tag = item.type === "shared"
            ? `Đã chia sẻ · ${item.commentsCount} bình luận`
            : `Của bạn${item.savedAt ? " · " + escapeHtml(new Date(item.savedAt).toLocaleString("vi-VN")) : ""}`;

        return `
            <div class="project-card">
                <div class="project-meta">
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.description)}</p>
                    <small>Tác giả: ${escapeHtml(item.author)} · ${tag}</small>
                </div>
                <div class="project-actions">${actionBtn}</div>
            </div>
        `;
    }).join("");
}

function createHomeProject() {
    const name = prompt("Tên project mới:", "Project mới");
    if (name === null) return;
    const description = prompt("Mô tả ngắn:", "");
    if (description === null) return;

    const u = getCurrentUser() || "guest";
    const map = getProjectsMap();
    const list = map[u] || [];
    const newId = "proj_" + Date.now();
    const record = {
        id: newId,
        name: name.trim() || "Project mới",
        description: description.trim(),
        savedAt: new Date().toISOString(),
        language: currentLang,
        workspace: { blocks: { languageVersion: 0, blocks: [] } }
    };
    map[u] = [record, ...list];
    setProjectsMap(map);
    activeProjectId = newId;
    if (workspace) {
        workspace.clear();
        updateCode();
    }
    renderHomeView();
    renderProjectsList();
}

function createClassroom() {
    const teacher = getCurrentUser() || "guest";
    const name = prompt("Tên lớp học:", "Lớp Tin học");
    if (name === null) return;
    const task = prompt("Nhiệm vụ / thông báo chung:", "Tạo chương trình Blockly và nộp bài.");
    if (task === null) return;

    const code = "CLS" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const list = getClassrooms();
    list.unshift({
        id: "cls_" + Date.now(),
        code,
        name: name.trim() || "Lớp học",
        teacher,
        task: task.trim() || "Tự do thực hành.",
        members: [teacher],
        assignments: [],
        submissions: [],
        messages: []
    });
    setClassrooms(list);
    renderClassroomView();
}

function joinClassroomByCode(targetId = null) {
    const me = getCurrentUser() || "guest";
    const list = getClassrooms();
    let cls = targetId ? list.find(c => c.id === targetId) : null;

    if (!cls) {
        const entered = prompt("Nhập mã lớp học (ví dụ CLS1A2B):", "");
        if (!entered) return;
        cls = list.find(c => c.code.toLowerCase() === entered.trim().toLowerCase());
        if (!cls) {
            alert("Không tìm thấy lớp với mã này.");
            return;
        }
    }

    if (!cls.members.includes(me)) {
        cls.members.push(me);
        setClassrooms(list);
    }
    renderClassroomView();
}

function addClassAssignment(classId) {
    const title = prompt("Tên bài tập:", "Bài thực hành Blockly");
    if (title === null) return;
    const due = prompt("Hạn nộp:", "Trong buổi học");
    if (due === null) return;

    const list = getClassrooms();
    const cls = list.find(c => c.id === classId);
    if (!cls) return;

    cls.assignments = cls.assignments || [];
    cls.assignments.unshift({
        id: "asm_" + Date.now(),
        title: title.trim() || "Bài tập",
        due: due.trim() || "Không giới hạn"
    });
    setClassrooms(list);
    renderClassroomView();
}

function submitClasswork(classId) {
    if (!workspace) {
        alert("Workspace chưa sẵn sàng.");
        return;
    }
    const me = getCurrentUser() || "guest";
    const list = getClassrooms();
    const cls = list.find(c => c.id === classId);
    if (!cls) return;

    const note = prompt("Ghi chú bài nộp:", "Đã hoàn thành");
    if (note === null) return;

    cls.members = cls.members || [];
    if (!cls.members.includes(me)) cls.members.push(me);

    cls.submissions = cls.submissions || [];
    cls.submissions.unshift({
        id: "sub_" + Date.now(),
        student: me,
        note: note.trim(),
        score: "",
        feedback: "",
        submittedAt: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
        workspace: Blockly.serialization.workspaces.save(workspace)
    });
    setClassrooms(list);
    renderClassroomView();
    alert("Đã nộp bài vào lớp " + cls.name + ".");
}

function gradeSubmission(classId, subId) {
    const list = getClassrooms();
    const cls = list.find(c => c.id === classId);
    const sub = cls?.submissions?.find(s => s.id === subId);
    if (!sub) return;

    const score = prompt("Điểm số:", sub.score || "10/10");
    if (score === null) return;
    const feedback = prompt("Nhận xét:", sub.feedback || "Làm tốt.");
    if (feedback === null) return;

    sub.score = score.trim();
    sub.feedback = feedback.trim();
    setClassrooms(list);
    renderClassroomView();
}

function openSubmission(classId, subId) {
    const cls = getClassrooms().find(c => c.id === classId);
    const sub = cls?.submissions?.find(s => s.id === subId);
    if (!sub || !workspace) return;

    workspace.clear();
    activeProjectId = null;
    Blockly.serialization.workspaces.load(sub.workspace, workspace);
    updateCode();
    switchView("workspace");
    document.getElementById("output").textContent = `✓ Đang mở bài nộp của ${sub.student} (${cls.name}).`;
}

function sendProjectInClass(classId) {
    if (!workspace) {
        alert("Workspace chưa sẵn sàng.");
        return;
    }
    const sender = getCurrentUser() || "guest";
    const cls = getClassrooms().find(c => c.id === classId);
    const peers = (cls?.members || []).filter(m => m !== sender);
    const recipient = prompt(
        `Gửi tới tài khoản nào${peers.length ? " (" + peers.join(", ") + ")" : ""}:`,
        cls?.teacher || ""
    );
    if (!recipient) return;

    const title = prompt("Tên project gửi đi:", "Project chia sẻ trong lớp");
    if (title === null) return;
    const note = prompt("Lời nhắn:", "");
    if (note === null) return;

    const toUser = recipient.trim();
    const inbox = getClassInbox();
    inbox[toUser] = inbox[toUser] || [];
    inbox[toUser].unshift({
        id: "inb_" + Date.now(),
        from: sender,
        fromName: getProfile(sender).displayName,
        title: title.trim() || "Project",
        note: note.trim(),
        time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
        workspace: Blockly.serialization.workspaces.save(workspace)
    });
    setClassInbox(inbox);
    renderReceivedProjects();
    alert(`Đã gửi project cho ${toUser}.`);
}

function openInboxProject(msgId) {
    const me = getCurrentUser() || "guest";
    const msg = (getClassInbox()[me] || []).find(m => m.id === msgId);
    if (!msg || !workspace) return;

    workspace.clear();
    activeProjectId = null;
    Blockly.serialization.workspaces.load(msg.workspace, workspace);
    updateCode();
    switchView("workspace");
    document.getElementById("output").textContent = `✓ Đang mở project "${msg.title}" từ ${msg.fromName}.`;
}

function sendClassMessage(e, classId) {
    e.preventDefault();
    const inp = document.getElementById("clsChatInput_" + classId);
    const text = (inp?.value || "").trim();
    if (!text) return;

    const me = getCurrentUser() || "guest";
    const list = getClassrooms();
    const cls = list.find(c => c.id === classId);
    if (!cls) return;

    cls.messages = cls.messages || [];
    cls.messages.push({
        sender: getProfile(me).displayName,
        text,
        time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    });
    setClassrooms(list);
    inp.value = "";
    renderClassroomView();
}

function renderReceivedProjects() {
    const box = document.getElementById("receivedProjectsBox");
    if (!box) return;
    const me = getCurrentUser() || "guest";
    const items = getClassInbox()[me] || [];

    if (!items.length) {
        box.innerHTML = `<strong>Project nhận được</strong><p style="margin:6px 0 0;font-size:12px;color:#9fb1c8;">Chưa có project nào gửi đến tài khoản <b>${escapeHtml(me)}</b>.</p>`;
        return;
    }

    box.innerHTML = `
        <strong>Project nhận được (${items.length})</strong>
        <div class="comment-list">
            ${items.map(m => `
                <div class="comment-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <div>
                        <strong>${escapeHtml(m.title)}</strong> <small style="color:#9fb1c8;">· Từ ${escapeHtml(m.fromName)} (${escapeHtml(m.time)})</small>
                        ${m.note ? `<p>${escapeHtml(m.note)}</p>` : ""}
                    </div>
                    <button class="run" onclick="openInboxProject('${escapeHtml(m.id)}')">Mở xem</button>
                </div>
            `).join("")}
        </div>
    `;
}

function renderClassroomView() {
    renderReceivedProjects();
    const listEl = document.getElementById("classroomList");
    if (!listEl) return;

    const list = getClassrooms();
    if (!list.length) {
        listEl.innerHTML = '<div class="empty-box">Chưa có lớp học nào. Bấm <b>+ Tạo lớp</b> để bắt đầu.</div>';
        return;
    }

    listEl.innerHTML = list.map(cls => {
        const assignments = cls.assignments || [];
        const submissions = cls.submissions || [];
        const messages = cls.messages || [];
        const members = cls.members || [];

        const asmHtml = assignments.length
            ? assignments.map(a => `<div>• <b>${escapeHtml(a.title)}</b> — Hạn: ${escapeHtml(a.due)}</div>`).join("")
            : `<div style="color:#9fb1c8;">Chưa có bài tập.</div>`;

        const subHtml = submissions.length
            ? submissions.map(s => `
                <div class="comment-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <div>
                        <strong>${escapeHtml(s.student)}</strong> <small style="color:#9fb1c8;">(${escapeHtml(s.submittedAt)})</small>
                        ${s.note ? `<div>${escapeHtml(s.note)}</div>` : ""}
                        ${(s.score || s.feedback) ? `<div style="color:#7ef2ce;">Điểm: ${escapeHtml(s.score || "-")} · Nhận xét: ${escapeHtml(s.feedback || "-")}</div>` : ""}
                    </div>
                    <div class="project-actions">
                        <button onclick="openSubmission('${escapeHtml(cls.id)}','${escapeHtml(s.id)}')">Xem bài</button>
                        <button onclick="gradeSubmission('${escapeHtml(cls.id)}','${escapeHtml(s.id)}')">Chấm điểm</button>
                    </div>
                </div>
            `).join("")
            : `<div style="color:#9fb1c8;">Chưa có bài nộp.</div>`;

        const chatHtml = messages.length
            ? messages.map(m => `<div><b>${escapeHtml(m.sender)}</b> <small style="color:#9fb1c8;">(${escapeHtml(m.time)})</small>: ${escapeHtml(m.text)}</div>`).join("")
            : `<div style="color:#9fb1c8;">Chưa có tin nhắn.</div>`;

        return `
            <div class="project-card" style="flex-direction:column;">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                    <div class="project-meta">
                        <h4>${escapeHtml(cls.name)} <small>(Mã: <b>${escapeHtml(cls.code)}</b>)</small></h4>
                        <p>${escapeHtml(cls.task)}</p>
                        <small>Giáo viên: ${escapeHtml(cls.teacher)} · Sĩ số/Điểm danh: ${members.length} (${escapeHtml(members.join(", "))})</small>
                    </div>
                    <div class="project-actions">
                        <button onclick="joinClassroomByCode('${escapeHtml(cls.id)}')">Điểm danh / Tham gia</button>
                        <button class="run" onclick="submitClasswork('${escapeHtml(cls.id)}')">Nộp bài</button>
                        <button onclick="sendProjectInClass('${escapeHtml(cls.id)}')">Gửi project</button>
                        <button onclick="addClassAssignment('${escapeHtml(cls.id)}')">+ Bài tập</button>
                    </div>
                </div>

                <div class="sub-box">
                    <strong>Bài tập lớp (${assignments.length})</strong>
                    <div style="margin-top:6px;display:grid;gap:4px;">${asmHtml}</div>
                </div>

                <div class="sub-box">
                    <strong>Bài nộp (${submissions.length})</strong>
                    <div class="comment-list" style="margin:6px 0 0;">${subHtml}</div>
                </div>

                <div class="sub-box">
                    <strong>Chat lớp học</strong>
                    <div style="margin:6px 0;display:grid;gap:4px;max-height:130px;overflow:auto;">${chatHtml}</div>
                    <form class="comment-form" onsubmit="sendClassMessage(event,'${escapeHtml(cls.id)}')">
                        <input type="text" id="clsChatInput_${escapeHtml(cls.id)}" placeholder="Nhập tin nhắn..." required>
                        <button type="submit" class="run">Gửi</button>
                    </form>
                </div>
            </div>
        `;
    }).join("");
}

function switchView(viewName) {
    currentViewName = viewName;
    document.body.classList.remove("home-mode", "projects-mode", "class-mode", "community-mode", "messages-mode", "voice-mode");
    if (viewName === "community") {
        document.body.classList.add("community-mode");
    } else if (viewName === "messages") {
        document.body.classList.add("messages-mode");
    } else if (viewName === "voice") {
        document.body.classList.add("voice-mode");
    } else if (viewName === "home") {
        document.body.classList.add("home-mode");
        renderHomeView();
    } else if (viewName === "projects") {
        document.body.classList.add("projects-mode");
        renderViewedProfileBox();
        renderProfileBox();
        renderProjectsList();
        renderSharedList();
        renderSharedDetail();
    } else if (viewName === "class") {
        document.body.classList.add("class-mode");
        renderClassroomView();
    } else {
        resizeWorkspace();
    }
}

function startNewProject() {
    if (workspace) workspace.clear();
    activeProjectId = null;
    updateCode();
    switchView("workspace");
}

function openProjectById(id) {
    const user = getCurrentUser() || "guest";
    const target = (getProjectsMap()[user] || []).find(item => item.id === id);
    if (!target || !workspace) return;

    workspace.clear();
    activeProjectId = target.id;
    Blockly.serialization.workspaces.load(target.workspace, workspace);
    updateCode();
    switchView("workspace");
    document.getElementById("output").textContent = `✓ Đã mở project "${target.name}".`;
}

function renameProjectById(id) {
    const user = getCurrentUser() || "guest";
    const map = getProjectsMap();
    const list = map[user] || [];
    const target = list.find(item => item.id === id);
    if (!target) return;

    const nextName = prompt("Nhập tên mới cho project:", target.name || "Project");
    if (nextName === null) return;

    target.name = nextName.trim() || target.name || "Project";
    target.savedAt = new Date().toISOString();
    setProjectsMap(map);
    renderProjectsList();
    renderHomeView();
}

function deleteProjectById(id) {
    const user = getCurrentUser() || "guest";
    const map = getProjectsMap();
    map[user] = (map[user] || []).filter(item => item.id !== id);
    setProjectsMap(map);
    if (activeProjectId === id) activeProjectId = null;
    renderProjectsList();
    renderHomeView();
}

function renderProjectsList() {
    const user = getCurrentUser() || "guest";
    const list = getProjectsMap()[user] || [];
    const container = document.getElementById("projectListContainer");

    if (!list.length) {
        container.innerHTML = '<div class="empty-box">Chưa có project nào được lưu. Bấm <b>Lưu</b> ở Workspace để đặt tên và lưu project.</div>';
        return;
    }

    container.innerHTML = list.map(proj => {
        const timeText = proj.savedAt ? new Date(proj.savedAt).toLocaleString("vi-VN") : "";
        return `
            <div class="project-card">
                <div class="project-meta">
                    <h4>${escapeHtml(proj.name || "Project")}</h4>
                    <p>${escapeHtml(proj.description || "Chưa có mô tả.")}</p>
                    <small>Cập nhật: ${escapeHtml(timeText)}</small>
                </div>
                <div class="project-actions">
                    <button class="run" onclick="openProjectById('${proj.id}')">Mở</button>
                    <button onclick="publishProjectToShare('${proj.id}')">Chia sẻ</button>
                    <button onclick="renameProjectById('${proj.id}')">Đổi tên</button>
                    <button class="danger" onclick="deleteProjectById('${proj.id}')">Xóa</button>
                </div>
            </div>
        `;
    }).join("");
}

function renderAuthUI() {
    const user = getCurrentUser();
    const avatar = user ? (getProfileMap()[user]?.avatar || "") : "";
    const badge = document.getElementById("userBadge");
    if (avatar) {
        badge.innerHTML = `${renderAvatar(avatar, 18)}<span>${escapeHtml(user)}</span>`;
    } else {
        badge.textContent = "👤 " + (user || t("guest"));
    }
    document.getElementById("loginBtn").style.display = user ? "none" : "";
    document.getElementById("registerBtn").style.display = user ? "none" : "";
    document.getElementById("logoutBtn").style.display = user ? "" : "none";
}

function ensureAuthEmailField() {
    const username = document.getElementById("authUsername");
    if (!username || document.getElementById("authEmail")) return;
    const wrapper = document.createElement("div");
    wrapper.id = "authEmailWrap";
    wrapper.style.marginBottom = "12px";
    const label = document.createElement("label");
    label.htmlFor = "authEmail";
    label.textContent = "Email";
    label.style.display = "block";
    label.style.marginBottom = "6px";
    const email = document.createElement("input");
    email.id = "authEmail";
    email.type = "email";
    email.autocomplete = "email";
    email.placeholder = "you@example.com";
    email.style.width = "100%";
    email.style.boxSizing = "border-box";
    wrapper.append(label, email);
    const usernameField = username.parentElement;
    const fieldContainer = usernameField?.parentElement || usernameField;
    fieldContainer.insertBefore(wrapper, usernameField);
}

function openAuthModal(mode) {
    authMode = mode;
    ensureAuthEmailField();
    document.getElementById("authTitle").textContent = mode === "register" ? t("register") : t("login");
    document.getElementById("authMessage").textContent = "";
    document.getElementById("authUsername").value = "";
    document.getElementById("authPassword").value = "";
    const email = document.getElementById("authEmail");
    if (email) {
        email.value = "";
        document.getElementById("authEmailWrap").style.display = mode === "register" ? "" : "none";
        email.required = mode === "register";
    }
    document.getElementById("authBackdrop").classList.add("open");
    (mode === "register" && email ? email : document.getElementById("authUsername")).focus();
}

function closeAuthModal() {
    document.getElementById("authBackdrop").classList.remove("open");
}

function closeAuthOnBackdrop(event) {
    if (event.target.id === "authBackdrop") closeAuthModal();
}

async function submitAuth(event) {
    event.preventDefault();
    const username = document.getElementById("authUsername").value.trim();
    const password = document.getElementById("authPassword").value;
    const email = document.getElementById("authEmail")?.value.trim().toLowerCase() || "";
    const msgEl = document.getElementById("authMessage");
    if (!supabaseClient || !supabaseReady) {
        msgEl.textContent = "Chưa kết nối được Supabase. Hãy tải lại trang và kiểm tra mạng.";
        return;
    }
    if (!username || !password) {
        msgEl.textContent = "Vui lòng nhập tên tài khoản và mật khẩu.";
        return;
    }
    if (password.length < 6) {
        msgEl.textContent = "Mật khẩu cần có ít nhất 6 ký tự.";
        return;
    }

    const submitButton = event.submitter || document.querySelector('#authBackdrop button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    msgEl.textContent = "Đang kết nối Supabase...";
    try {
        if (authMode === "register") {
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                msgEl.textContent = "Vui lòng nhập email hợp lệ.";
                return;
            }
            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password,
                options: { data: { username, display_name: username } }
            });
            if (error) throw error;
            if (data.session && data.user) {
                await activateSupabaseUser(data.user);
                msgEl.textContent = "✓ Đăng ký thành công và đã đăng nhập!";
                closeAuthModal();
            } else {
                msgEl.textContent = "✓ Đã gửi đăng ký. Hãy mở email để xác nhận, sau đó đăng nhập.";
            }
        } else {
            if (!username.includes("@")) {
                throw new Error("Hãy nhập email đã đăng ký vào ô Tên tài khoản để đăng nhập.");
            }
            const { data, error } = await supabaseClient.auth.signInWithPassword({ email: username, password });
            if (error) throw error;
            await activateSupabaseUser(data.user);
            msgEl.textContent = t("loginOk");
            closeAuthModal();
        }
    } catch (error) {
        msgEl.textContent = error.message || "Có lỗi khi xác thực với Supabase.";
    } finally {
        if (submitButton) submitButton.disabled = false;
    }
}

async function activateSupabaseUser(authUser) {
    if (!authUser) return;
    const username = authUser.user_metadata?.username || authUser.user_metadata?.display_name || authUser.email?.split("@")[0] || "user";
    authStateChanging = true;
    localStorage.setItem(AUTH_KEY, username);
    const profileMap = getProfileMap();
    profileMap[username] = {
        ...(profileMap[username] || {}),
        username,
        displayName: authUser.user_metadata?.display_name || username,
        email: authUser.email || "",
        supabaseId: authUser.id
    };
    setProfileMap(profileMap);
    activeProjectId = null;
    renderAuthUI();
    if (workspace) loadSavedProjectFromBrowser();
    if (typeof switchView === "function") switchView(currentViewName);
    authStateChanging = false;
}

async function logoutUser() {
    if (supabaseClient) {
        const { error } = await supabaseClient.auth.signOut();
        if (error) {
            document.getElementById("output").textContent = "Lỗi đăng xuất: " + error.message;
            return;
        }
    }
    localStorage.removeItem(AUTH_KEY);
    activeProjectId = null;
    renderAuthUI();
    loadSavedProjectFromBrowser();
    switchView(currentViewName);
    document.getElementById("output").textContent = t("logoutOk");
}

async function initSupabaseAuth() {
    await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
    if (!window.supabase?.createClient) throw new Error("Thư viện Supabase chưa tải được.");
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    supabaseReady = true;
    if (data.session?.user) await activateSupabaseUser(data.session.user);
    else {
        localStorage.removeItem(AUTH_KEY);
        renderAuthUI();
    }
    supabaseClient.auth.onAuthStateChange((_event, session) => {
        if (authStateChanging) return;
        if (session?.user) {
            // Defer UI work outside Supabase's auth callback to avoid lock contention.
            Promise.resolve().then(() => activateSupabaseUser(session.user));
        } else {
            localStorage.removeItem(AUTH_KEY);
            renderAuthUI();
        }
    });
}

function makeToolbox() {
    return {
        kind: "categoryToolbox",
        contents: [
            {
                kind: "category", name: t("logic"), categorystyle: "logic_category",
                contents: [
                    { kind: "block", type: "controls_if" },
                    { kind: "block", type: "controls_ifelse" },
                    { kind: "block", type: "logic_compare" },
                    { kind: "block", type: "logic_operation" },
                    { kind: "block", type: "logic_negate" },
                    { kind: "block", type: "logic_boolean" },
                    { kind: "block", type: "logic_null" },
                    { kind: "block", type: "logic_ternary" }
                ]
            },
            {
                kind: "category", name: t("loops"), categorystyle: "loop_category",
                contents: [
                    { kind: "block", type: "controls_repeat_ext" },
                    { kind: "block", type: "controls_whileUntil" },
                    { kind: "block", type: "controls_for" },
                    { kind: "block", type: "controls_forEach" },
                    { kind: "block", type: "controls_flow_statements" }
                ]
            },
            {
                kind: "category", name: t("math"), categorystyle: "math_category",
                contents: [
                    { kind: "block", type: "math_number" },
                    { kind: "block", type: "math_arithmetic" },
                    { kind: "block", type: "math_single" },
                    { kind: "block", type: "math_trig" },
                    { kind: "block", type: "math_constant" },
                    { kind: "block", type: "math_number_property" },
                    { kind: "block", type: "math_round" },
                    { kind: "block", type: "math_on_list" },
                    { kind: "block", type: "math_modulo" },
                    { kind: "block", type: "math_constrain" },
                    { kind: "block", type: "math_random_int" },
                    { kind: "block", type: "math_random_float" },
                    { kind: "block", type: "math_atan2" }
                ]
            },
            {
                kind: "category", name: t("text"), categorystyle: "text_category",
                contents: [
                    { kind: "block", type: "text" },
                    { kind: "block", type: "text_join" },
                    { kind: "block", type: "text_append" },
                    { kind: "block", type: "text_length" },
                    { kind: "block", type: "text_isEmpty" },
                    { kind: "block", type: "text_indexOf" },
                    { kind: "block", type: "text_charAt" },
                    { kind: "block", type: "text_getSubstring" },
                    { kind: "block", type: "text_changeCase" },
                    { kind: "block", type: "text_trim" },
                    { kind: "block", type: "text_print" },
                    { kind: "block", type: "text_prompt_ext" },
                    { kind: "block", type: "text_count" },
                    { kind: "block", type: "text_replace" },
                    { kind: "block", type: "text_reverse" }
                ]
            },
            { kind: "category", name: t("variables"), categorystyle: "variable_category", custom: "VARIABLE" },
            {
                kind: "category", name: t("lists"), categorystyle: "list_category",
                contents: [
                    { kind: "block", type: "lists_create_empty" },
                    { kind: "block", type: "lists_create_with" },
                    { kind: "block", type: "lists_repeat" },
                    { kind: "block", type: "lists_length" },
                    { kind: "block", type: "lists_isEmpty" },
                    { kind: "block", type: "lists_indexOf" },
                    { kind: "block", type: "lists_getIndex" },
                    { kind: "block", type: "lists_setIndex" },
                    { kind: "block", type: "lists_getSublist" },
                    { kind: "block", type: "lists_split" },
                    { kind: "block", type: "lists_sort" },
                    { kind: "block", type: "lists_reverse" }
                ]
            },
            { kind: "category", name: t("functions"), categorystyle: "procedure_category", custom: "PROCEDURE" },
            {
                kind: "category", name: t("colours"), colour: "#d65b45",
                contents: [
                    { kind: "block", type: "colour_custom" },
                    { kind: "block", type: "colour_random_custom" },
                    { kind: "block", type: "colour_rgb_custom" },
                    { kind: "block", type: "colour_blend_custom" }
                ]
            }
        ]
    };
}

function defineColourBlocks() {
    const defs = [
        { type: "colour_custom", message0: "%1", args0: [{ type: "field_colour", name: "COLOUR", colour: "#ff0000" }], output: "Colour", colour: 20 },
        { type: "colour_random_custom", message0: "%1", args0: [{ type: "field_label", text: t("random") }], output: "Colour", colour: 20 },
        {
            type: "colour_rgb_custom", message0: t("rgb"),
            args0: [
                { type: "field_number", name: "RED", value: 100, min: 0, max: 100 },
                { type: "field_number", name: "GREEN", value: 50, min: 0, max: 100 },
                { type: "field_number", name: "BLUE", value: 0, min: 0, max: 100 }
            ],
            output: "Colour", colour: 20
        },
        {
            type: "colour_blend_custom", message0: t("blend"),
            args0: [
                { type: "input_value", name: "COLOUR1", check: "Colour" },
                { type: "input_value", name: "COLOUR2", check: "Colour" },
                { type: "field_number", name: "RATIO", value: 0.5, min: 0, max: 1 }
            ],
            output: "Colour", colour: 20
        }
    ];
    defs.forEach(def => {
        Blockly.Blocks[def.type] = { init() { this.jsonInit(def); } };
    });
}

function registerGenerators() {
    generators = {};
    if (window.javascript?.javascriptGenerator) generators.javascript = window.javascript.javascriptGenerator;
    if (window.python?.pythonGenerator) generators.python = window.python.pythonGenerator;
    if (window.php?.phpGenerator) generators.php = window.php.phpGenerator;
    if (window.lua?.luaGenerator) generators.lua = window.lua.luaGenerator;
    if (window.dart?.dartGenerator) generators.dart = window.dart.dartGenerator;

    const random = {
        javascript: '("#" + Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0"))',
        python: '("#%06x" % __import__("random").randint(0, 16777215))',
        php: 'sprintf("#%06x", mt_rand(0, 16777215))',
        lua: 'string.format("#%06x", math.random(0, 16777215))',
        dart: '"#" + DateTime.now().microsecondsSinceEpoch.toRadixString(16).padLeft(6, "0").substring(0, 6)'
    };

    Object.entries(generators).forEach(([lang, gen]) => {
        gen.forBlock.colour_custom = block => [JSON.stringify(block.getFieldValue("COLOUR")), gen.ORDER_ATOMIC];
        gen.forBlock.colour_rgb_custom = block => {
            const values = ["RED", "GREEN", "BLUE"].map(name =>
                Math.round(Number(block.getFieldValue(name)) * 2.55).toString(16).padStart(2, "0")
            );
            return [JSON.stringify("#" + values.join("")), gen.ORDER_ATOMIC];
        };
        gen.forBlock.colour_random_custom = () => [random[lang], gen.ORDER_ATOMIC];
        gen.forBlock.colour_blend_custom = block => {
            const a = gen.valueToCode(block, "COLOUR1", gen.ORDER_ATOMIC) || '"#ff0000"';
            const b = gen.valueToCode(block, "COLOUR2", gen.ORDER_ATOMIC) || '"#0000ff"';
            const ratio = Number(block.getFieldValue("RATIO"));
            if (lang === "javascript") return [`blendColours(${a}, ${b}, ${ratio})`, gen.ORDER_FUNCTION_CALL];
            return [a, gen.ORDER_ATOMIC];
        };
    });

    if (generators.javascript) {
        generators.javascript.forBlock.text_print = block => {
            const value = generators.javascript.valueToCode(block, "TEXT", generators.javascript.ORDER_NONE) || "''";
            return `console.log(${value});\n`;
        };
    }
}

function getWorkspaceXmlText() {
    return Blockly.Xml.domToPrettyText(Blockly.Xml.workspaceToDom(workspace));
}

function getSelectedCode() {
    if (selectedFormat === "xml") return getWorkspaceXmlText();
    if (selectedFormat === "json") return JSON.stringify(Blockly.serialization.workspaces.save(workspace), null, 2);
    if (!generators[selectedFormat]) return "// Chưa tải bộ chuyển mã cho ngôn ngữ này";
    return generators[selectedFormat].workspaceToCode(workspace);
}

function updateCode() {
    if (!workspace || selectedFormat === "blocks") return;
    try {
        document.getElementById("code").textContent = getSelectedCode() || "// Chưa có mã";
    } catch (error) {
        document.getElementById("code").textContent = "Lỗi tạo mã: " + error.message;
    }
}

function downloadXml() {
    if (!workspace) return;
    const blob = new Blob([getWorkspaceXmlText()], { type: "application/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "blockly-project.xml";
    link.click();
    URL.revokeObjectURL(url);

    switchView("workspace");
    document.body.classList.remove("blocks-only");
    resizeWorkspace();
    document.getElementById("output").textContent = t("xmlSaved");
    document.getElementById("status").textContent = t("success");
}

function blendColours(c1, c2, ratio) {
    const a = String(c1).replace("#", "").padEnd(6, "0");
    const b = String(c2).replace("#", "").padEnd(6, "0");
    const r = Math.max(0, Math.min(1, Number(ratio) || 0));
    const parts = [0, 2, 4].map(i => {
        const x = parseInt(a.slice(i, i + 2), 16) || 0;
        const y = parseInt(b.slice(i, i + 2), 16) || 0;
        return Math.round(x * (1 - r) + y * r).toString(16).padStart(2, "0");
    });
    return "#" + parts.join("");
}

function formatLogArg(arg) {
    if (typeof arg === "object" && arg !== null) {
        try { return JSON.stringify(arg); } catch { return String(arg); }
    }
    return String(arg);
}

function resizeWorkspace() {
    if (workspace && currentViewName === "workspace") {
        Blockly.svgResize(workspace);
    }
}

function runCode() {
    switchView("workspace");
    const output = document.getElementById("output");
    const status = document.getElementById("status");

    if (selectedFormat === "blocks") {
        document.body.classList.remove("blocks-only");
        resizeWorkspace();
    }

    output.textContent = "";
    status.textContent = t("running");

    try {
        if (!generators.javascript) throw new Error("Thiếu trình chạy JavaScript.");
        const code = generators.javascript.workspaceToCode(workspace);
        if (!code.trim()) {
            output.textContent = t("empty");
            status.textContent = t("error");
            return;
        }

        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => {
            originalLog(...args);
            logs.push(args.map(formatLogArg).join(" "));
        };

        try {
            new Function("blendColours", code)(blendColours);
        } finally {
            console.log = originalLog;
        }

        output.textContent = logs.length ? logs.join("\n") + "\n\n" + t("done") : t("noPrint");
        status.textContent = t("success");
    } catch (error) {
        output.textContent = "❌ " + error.message;
        status.textContent = t("error");
    }
}

function saveProject() {
    if (!workspace) return;

    const user = getCurrentUser() || "guest";
    const map = getProjectsMap();
    const list = map[user] || [];
    const existing = list.find(item => item.id === activeProjectId);

    const defaultName = existing?.name || `Project ${list.length + 1}`;
    const entered = prompt("Đặt tên cho project:", defaultName);
    if (entered === null) return;

    const defaultDesc = existing?.description || "";
    const enteredDesc = prompt("Mô tả project (description):", defaultDesc);
    if (enteredDesc === null) return;

    const projectName = entered.trim() || defaultName;
    const projectId = existing?.id || ("proj_" + Date.now());
    const record = {
        id: projectId,
        name: projectName,
        description: enteredDesc.trim(),
        savedAt: new Date().toISOString(),
        language: currentLang,
        workspace: Blockly.serialization.workspaces.save(workspace)
    };

    map[user] = existing ? list.map(item => (item.id === projectId ? record : item)) : [record, ...list];
    setProjectsMap(map);
    activeProjectId = projectId;

    switchView("workspace");
    document.body.classList.remove("blocks-only");
    resizeWorkspace();
    document.getElementById("output").textContent = `✓ Đã lưu project "${projectName}".`;
    document.getElementById("status").textContent = t("success");
}

function loadSavedProjectFromBrowser() {
    if (!workspace) return false;

    const user = getCurrentUser() || "guest";
    const list = getProjectsMap()[user] || [];
    workspace.clear();

    const target = activeProjectId
        ? (list.find(item => item.id === activeProjectId) || null)
        : (list[0] || null);

    if (!target) {
        activeProjectId = null;
        updateCode();
        return false;
    }

    activeProjectId = target.id;
    Blockly.serialization.workspaces.load(target.workspace, workspace);
    updateCode();
    return true;
}

function clearWorkspace() {
    if (!workspace) return;
    switchView("workspace");
    if (confirm(t("confirm"))) {
        workspace.clear();
        activeProjectId = null;
        document.getElementById("output").textContent = t("cleared");
        document.getElementById("code").textContent = "// Mã nguồn sẽ xuất hiện ở đây";
        updateCode();
    }
}

function loadScript(src, optional = false, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        const timer = setTimeout(() => {
            if (optional) resolve(false);
            else reject(new Error("Quá thời gian tải " + src));
        }, timeoutMs);
        s.onload = () => {
            clearTimeout(timer);
            resolve(true);
        };
        s.onerror = () => {
            clearTimeout(timer);
            if (optional) resolve(false);
            else reject(new Error("Không tải được " + src));
        };
        document.head.appendChild(s);
    });
}

async function ensureBlocklyLang(langKey) {
    const msgCode = I18N[langKey]?.blocklyMsg || "en";
    if (loadedMsgLangs.has(msgCode)) return;
    await loadScript(`${activeCdnBase}msg/${msgCode}.js`, true);
    loadedMsgLangs.add(msgCode);
}

async function applyLanguage(lang) {
    currentLang = lang;
    await ensureBlocklyLang(lang);

    document.getElementById("appTitle").textContent = t("app");
    document.getElementById("loginBtn").textContent = t("login");
    document.getElementById("registerBtn").textContent = t("register");
    document.getElementById("logoutBtn").textContent = t("logout");
    document.getElementById("usernameLabel").textContent = t("username");
    document.getElementById("passwordLabel").textContent = t("password");
    document.getElementById("cancelAuthBtn").textContent = t("cancel");
    document.getElementById("submitAuthBtn").textContent = t("confirmBtn");
    document.getElementById("projectsTabBtn").textContent = t("projects");
    document.getElementById("projectsHeading").textContent = t("projectsHeading");
    document.getElementById("saveBtn").textContent = t("save");
    document.getElementById("xmlBtn").textContent = t("downloadXml");
    document.getElementById("clearBtn").textContent = t("clear");
    document.getElementById("runBtn").textContent = t("run");
    document.getElementById("workspaceLabel").textContent = t("workspace");
    document.getElementById("outputTitle").textContent = t("outputTitle");
    renderAuthUI();
    renderProfileBox();
    renderViewedProfileBox();

    if (selectedFormat === "blocks") document.getElementById("codeTitle").textContent = t("codeTitle");

    defineColourBlocks();

    if (workspace) {
        const state = Blockly.serialization.workspaces.save(workspace);
        workspace.updateToolbox(makeToolbox());
        Blockly.serialization.workspaces.load(state, workspace);
        resizeWorkspace();
        updateCode();
    }
}

function selectFormat(format) {
    selectedFormat = format;
    document.querySelectorAll(".format-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.format === format);
    });

    if (format === "blocks") {
        document.body.classList.add("blocks-only");
        document.getElementById("codeTitle").textContent = t("codeTitle");
        document.getElementById("status").textContent = "● BLOCKS";
    } else {
        document.body.classList.remove("blocks-only");
        document.getElementById("codeTitle").textContent = "〈/〉 " + format.toUpperCase();
        document.getElementById("status").textContent = "● READY";
        updateCode();
    }
    resizeWorkspace();
}

document.querySelectorAll(".format-tab").forEach(tab => {
    tab.addEventListener("click", () => selectFormat(tab.dataset.format));
});

window.addEventListener("resize", resizeWorkspace);

async function loadCoreBlockly() {
    for (const base of CDN_LIST) {
        try {
            activeCdnBase = base;
            await loadScript(base + "blockly_compressed.js");
            await loadScript(base + "blocks_compressed.js");
            return;
        } catch {
            // Thử CDN tiếp theo
        }
    }
    throw new Error("Không tải được core Blockly từ CDN.");
}

async function init() {
    try {
        await initSupabaseAuth();
    } catch (authError) {
        console.error("Supabase initialization failed:", authError);
        const authMessage = document.getElementById("authMessage");
        if (authMessage) authMessage.textContent = "Không kết nối được Supabase: " + authError.message;
        supabaseReady = false;
        renderAuthUI();
    }
    renderProfileBox();
    renderHomeView();
    renderClassroomView();
    document.body.classList.add("blocks-only");

    try {
        await loadCoreBlockly();
        await Promise.all([
            loadScript(activeCdnBase + "javascript_compressed.js", true),
            loadScript(activeCdnBase + "python_compressed.js", true),
            loadScript(activeCdnBase + "php_compressed.js", true),
            loadScript(activeCdnBase + "lua_compressed.js", true),
            loadScript(activeCdnBase + "dart_compressed.js", true)
        ]);

        const saved = localStorage.getItem("blocklyLanguage") || "vi";
        currentLang = saved;
        document.getElementById("language").value = saved;

        await ensureBlocklyLang(saved);
        defineColourBlocks();
        registerGenerators();

        const theme = Blockly.Theme.defineTheme("workspaceTheme", {
            base: Blockly.Themes.Classic,
            categoryStyles: {
                logic_category: { colour: "#5C81A6" },
                loop_category: { colour: "#5CA65C" },
                math_category: { colour: "#5C68A6" },
                text_category: { colour: "#2A9D8F" },
                variable_category: { colour: "#A65C81" },
                list_category: { colour: "#745CA6" },
                procedure_category: { colour: "#B45AC8" }
            },
            componentStyles: {
                workspaceBackgroundColour: "#ffffff",
                toolboxBackgroundColour: "#172536",
                toolboxForegroundColour: "#ffffff",
                flyoutBackgroundColour: "#26384d",
                flyoutForegroundColour: "#ffffff",
                flyoutOpacity: 1,
                scrollbarColour: "#8794a5",
                insertionMarkerColour: "#27c99a",
                insertionMarkerOpacity: 0.3
            }
        });

        workspace = Blockly.inject("blocklyDiv", {
            toolbox: makeToolbox(),
            renderer: "thrasos",
            theme: theme,
            grid: { spacing: 20, length: 2, colour: "#c7cbd1", snap: true },
            zoom: { controls: true, wheel: true, startScale: 1, maxScale: 2, minScale: 0.5 },
            trashcan: true,
            move: { scrollbars: true, drag: true, wheel: true }
        });

        workspace.addChangeListener(updateCode);

        document.getElementById("language").addEventListener("change", async e => {
            localStorage.setItem("blocklyLanguage", e.target.value);
            await applyLanguage(e.target.value);
        });

        await applyLanguage(saved);
        loadSavedProjectFromBrowser();
        selectFormat("blocks");
        document.getElementById("output").textContent = t("ready");
    } catch (error) {
        document.body.classList.remove("blocks-only");
        document.getElementById("output").textContent =
            "Không tải được Blockly: " + error.message + "\nHãy kiểm tra mạng và tải lại trang.";
        document.getElementById("status").textContent = "● LOAD ERROR";
    }
}

init();
