module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/LB-projects/Test-Task/Todo-list-update/lib/api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "api",
    ()=>api,
    "todoApi",
    ()=>todoApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
const API_BASE_URL = ("TURBOPACK compile-time value", "http://172.16.16.28:8000/api") || 'http://localhost:8000/api';
const api = __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});
const todoApi = {
    getAll: async ()=>{
        const response = await api.get('/todos');
        return response.data.data || [];
    },
    getById: async (id)=>{
        const response = await api.get(`/todos/${id}`);
        if (!response.data.data) {
            throw new Error('Todo not found');
        }
        return response.data.data;
    },
    create: async (data)=>{
        const response = await api.post('/todos', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        if (!response.data.data) {
            throw new Error('Failed to create todo');
        }
        return response.data.data;
    },
    update: async (id, data)=>{
        data.append('_method', 'PUT');
        const response = await api.post(`/todos/${id}`, data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        if (!response.data.data) {
            throw new Error('Failed to update todo');
        }
        return response.data.data;
    },
    delete: async (id)=>{
        await api.delete(`/todos/${id}`);
    },
    getFileUrl: (filePath)=>{
        if (!filePath) return '';
        const baseUrl = ("TURBOPACK compile-time value", "http://172.16.16.28:8000/api") || 'http://localhost:8000';
        return `${baseUrl.replace('/api', '')}/storage/${filePath}`;
    }
};
}),
"[project]/LB-projects/Test-Task/Todo-list-update/lib/auth.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authApi",
    ()=>authApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/lib/api.ts [app-ssr] (ecmascript)");
;
const authApi = {
    register: async (name, email, password, password_confirmation)=>{
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].post('/register', {
            name,
            email,
            password,
            password_confirmation
        });
        return response.data;
    },
    login: async (email, password)=>{
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].post('/login', {
            email,
            password
        });
        return response.data;
    },
    logout: async ()=>{
        await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].post('/logout');
    },
    me: async ()=>{
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].get('/me');
        return response.data.data;
    },
    setToken: (token)=>{
        localStorage.setItem('auth_token', token);
        __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].defaults.headers.common['Authorization'] = `Bearer ${token}`;
    },
    getToken: ()=>{
        return localStorage.getItem('auth_token');
    },
    removeToken: ()=>{
        localStorage.removeItem('auth_token');
        delete __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].defaults.headers.common['Authorization'];
    },
    initAuth: ()=>{
        const token = authApi.getToken();
        if (token) {
            __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
    }
};
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TodoCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
'use client';
;
;
;
function TodoCard({ todo, onToggle, onEdit, onDelete, onView, getFileUrl }) {
    const [isDeleting, setIsDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isToggling, setIsToggling] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleToggle = async ()=>{
        setIsToggling(true);
        try {
            await onToggle(todo.id, !todo.is_completed);
        } finally{
            setIsToggling(false);
        }
    };
    const handleDelete = async ()=>{
        if (window.confirm('Are you sure you want to delete this todo?')) {
            setIsDeleting(true);
            try {
                await onDelete(todo.id);
            } catch  {
                setIsDeleting(false);
            }
        }
    };
    const formatDate = (dateString)=>{
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    };
    const formatDateShort = (dateString)=>{
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric'
        }).format(date);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `group bg-white border-1 border-gray-200 rounded-lg hover:border-gray-300 transition-all ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 mb-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleToggle,
                            disabled: isToggling,
                            className: "flex-shrink-0 mt-0.5 focus:outline-none",
                            children: isToggling ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 border-2 border-gray-200 rounded-full"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                        lineNumber: 74,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                        lineNumber: 75,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                lineNumber: 73,
                                columnNumber: 15
                            }, this) : todo.is_completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                className: "w-5 h-5 text-green-600 transition-colors"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                lineNumber: 78,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                className: "w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                lineNumber: 80,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-base font-semibold ${todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'}`,
                                    children: todo.title
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-gray-500 mt-0.5",
                                    children: todo.description
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `px-3 py-1 rounded-lg text-xs font-bold uppercase ${todo.priority === 'high' ? 'bg-red-100 text-red-700' : todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`,
                            children: todo.priority
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs text-gray-500",
                            children: formatDateShort(todo.created_at)
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onView(todo),
                                    className: "p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md",
                                    title: "View details",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                    lineNumber: 114,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onEdit(todo),
                                    className: "p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md",
                                    title: "Edit todo",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                        lineNumber: 126,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleDelete,
                                    disabled: isDeleting,
                                    className: "p-2 text-gray-600 hover:text-red-600 transition-colors hover:bg-red-600/10 hover:rounded-md",
                                    title: "Delete todo",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
            lineNumber: 65,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TodoCardGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
'use client';
;
;
;
function TodoCardGrid({ todo, onToggle, onEdit, onDelete, onView, getFileUrl }) {
    const [isDeleting, setIsDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isToggling, setIsToggling] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleToggle = async ()=>{
        setIsToggling(true);
        try {
            await onToggle(todo.id, !todo.is_completed);
        } finally{
            setIsToggling(false);
        }
    };
    const handleDelete = async ()=>{
        if (window.confirm('Are you sure you want to delete this todo?')) {
            setIsDeleting(true);
            try {
                await onDelete(todo.id);
            } catch (error) {
                setIsDeleting(false);
            }
        }
    };
    const formatDate = (dateString)=>{
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric'
        }).format(date);
    };
    const formatDateShort = (dateString)=>{
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric'
        }).format(date);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `group bg-white border-1 border-gray-200 rounded-lg hover:border-gray-300 transition-all ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 mb-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleToggle,
                            disabled: isToggling,
                            className: "flex-shrink-0 mt-0.5 focus:outline-none",
                            children: isToggling ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 border-2 border-gray-200 rounded-full"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                        lineNumber: 71,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                        lineNumber: 72,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                lineNumber: 70,
                                columnNumber: 15
                            }, this) : todo.is_completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                className: "w-5 h-5 text-green-600 transition-colors"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                lineNumber: 75,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                className: "w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                lineNumber: 77,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: `text-base font-semibold ${todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'}`,
                                    children: todo.title
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-gray-500 mt-0.5",
                                    children: todo.description
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `px-3 py-1 rounded-lg text-xs font-bold uppercase ${todo.priority === 'high' ? 'bg-red-100 text-red-700' : todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`,
                            children: todo.priority
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs text-gray-500",
                            children: formatDateShort(todo.created_at)
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onView(todo),
                                    className: "p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md",
                                    title: "View details",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onEdit(todo),
                                    className: "p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md",
                                    title: "Edit todo",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                    lineNumber: 118,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleDelete,
                                    disabled: isDeleting,
                                    className: "p-2 text-gray-600 hover:text-red-600 transition-colors hover:bg-red-600/10 hover:rounded-md",
                                    title: "Delete todo",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TodoForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
'use client';
;
;
;
function TodoForm({ onSubmit, initialData, submitButtonText = 'Add Todo', isLoading = false }) {
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialData?.title || '');
    const [description, setDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialData?.description || '');
    const [isCompleted, setIsCompleted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialData?.is_completed || false);
    const [priority, setPriority] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialData?.priority || 'medium');
    const [selectedFile, setSelectedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const handleFileChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            if (file.type !== 'application/pdf') {
                setErrors({
                    ...errors,
                    file: 'Only PDF files are allowed'
                });
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                setErrors({
                    ...errors,
                    file: 'File size must be less than 10MB'
                });
                return;
            }
            setSelectedFile(file);
            setErrors({
                ...errors,
                file: ''
            });
        }
    };
    const removeFile = ()=>{
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setErrors({});
        if (!title.trim()) {
            setErrors({
                title: 'Title is required'
            });
            return;
        }
        const formData = new FormData();
        formData.append('title', title.trim());
        formData.append('description', description.trim());
        formData.append('is_completed', isCompleted ? '1' : '0');
        formData.append('priority', priority);
        if (selectedFile) {
            formData.append('file', selectedFile);
        }
        try {
            await onSubmit(formData);
            if (!initialData) {
                setTitle('');
                setDescription('');
                setIsCompleted(false);
                setPriority('medium');
                setSelectedFile(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            }
        } catch (error) {
            const err = error;
            if (err.response?.data?.errors) {
                const apiErrors = {};
                Object.keys(err.response.data.errors).forEach((key)=>{
                    const messages = err.response?.data?.errors?.[key];
                    if (messages && messages.length > 0) {
                        apiErrors[key] = messages[0];
                    }
                });
                setErrors(apiErrors);
            } else {
                setErrors({
                    general: 'An error occurred. Please try again.'
                });
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        className: "space-y-4",
        children: [
            errors.general && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm",
                children: errors.general
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 106,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "title",
                        className: "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide",
                        children: [
                            "Title ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-red-500",
                                children: "*"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 113,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        id: "title",
                        value: title,
                        onChange: (e)=>setTitle(e.target.value),
                        className: `w-full px-3 py-2 border-1 rounded-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium placeholder:text-gray-400 ${errors.title ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'}`,
                        placeholder: "What needs to be done?",
                        disabled: isLoading
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    errors.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-red-600 font-medium",
                        children: errors.title
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "description",
                        className: "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide",
                        children: "Description"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        id: "description",
                        value: description,
                        onChange: (e)=>setDescription(e.target.value),
                        rows: 3,
                        className: `w-full px-3 py-2 border-1 rounded-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none font-medium placeholder:text-gray-400 ${errors.description ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'}`,
                        placeholder: "Add more details... (optional)",
                        disabled: isLoading
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    errors.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-red-600 font-medium",
                        children: errors.description
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide",
                        children: "Priority"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setPriority('low'),
                                disabled: isLoading,
                                className: `px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${priority === 'low' ? 'bg-green-600/60 text-white border-1 border-green-600' : 'bg-gray-100 text-gray-700 hover:bg-green-50 border-1 border-gray-200'}`,
                                children: "Low"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setPriority('medium'),
                                disabled: isLoading,
                                className: `px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${priority === 'medium' ? 'bg-yellow-600/60 text-white border-1 border-yellow-600' : 'bg-gray-100 text-gray-700 hover:bg-yellow-50 border-1 border-gray-200'}`,
                                children: "Medium"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setPriority('high'),
                                disabled: isLoading,
                                className: `px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${priority === 'high' ? 'bg-red-600/60 text-white border-1 border-red-600' : 'bg-gray-100 text-gray-700 hover:bg-red-50 border-1 border-gray-200'}`,
                                children: "High"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide",
                        children: "Attach PDF File (Optional)"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex-1 cursor-pointer group/upload",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex items-center justify-center px-4 py-3 border-2 border-dashed rounded-lg transition-all duration-300 ${errors.file ? 'border-red-500 bg-red-50' : 'border-blue-300 hover:border-blue-500 hover:bg-blue-50/50 group-hover/upload:scale-[1.02]'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                className: `w-5 h-5 mr-2 transition-colors ${selectedFile ? 'text-blue-600' : 'text-gray-400 group-hover/upload:text-blue-500'}`
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                                lineNumber: 206,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-medium text-gray-600 group-hover/upload:text-blue-700 transition-colors",
                                                children: selectedFile ? selectedFile.name : 'Choose PDF (max 10MB)'
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                                lineNumber: 207,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                        lineNumber: 201,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        ref: fileInputRef,
                                        type: "file",
                                        accept: ".pdf",
                                        onChange: handleFileChange,
                                        className: "hidden",
                                        disabled: isLoading
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                        lineNumber: 211,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            selectedFile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: removeFile,
                                className: "p-3 bg-blue-600",
                                disabled: isLoading,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                    lineNumber: 227,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                                lineNumber: 221,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    errors.file && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-red-600 font-medium",
                        children: errors.file
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            initialData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        id: "is_completed",
                        checked: isCompleted,
                        onChange: (e)=>setIsCompleted(e.target.checked),
                        className: "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500",
                        disabled: isLoading
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 238,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "is_completed",
                        className: "ml-2 text-sm text-gray-700",
                        children: "Mark as completed"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                        lineNumber: 246,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 237,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                disabled: isLoading,
                className: "w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium",
                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin mr-3"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                            lineNumber: 259,
                            columnNumber: 13
                        }, this),
                        "Processing..."
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        initialData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                            className: "w-6 h-6 mr-2"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                            lineNumber: 264,
                            columnNumber: 28
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {}, void 0, false),
                        submitButtonText
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AuthForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/log-in.js [app-ssr] (ecmascript) <export default as LogIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/mail.js [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
'use client';
;
;
;
function AuthForm({ mode, onSubmit, onToggleMode, isLoading = false }) {
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [passwordConfirmation, setPasswordConfirmation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setName('');
        setEmail('');
        setPassword('');
        setPasswordConfirmation('');
        setErrors({});
    }, [
        mode
    ]);
    const validateEmail = (email)=>{
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const validatePassword = (password)=>{
        const errors = [];
        if (password.length < 8) {
            errors.push('Must be at least 8 characters long');
        }
        if (!/[A-Z]/.test(password)) {
            errors.push('Must contain at least one uppercase letter');
        }
        if (!/[a-z]/.test(password)) {
            errors.push('Must contain at least one lowercase letter');
        }
        if (!/[0-9]/.test(password)) {
            errors.push('Must contain at least one number');
        }
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
            errors.push('Must contain at least one special character (!@#$%^&*...)');
        }
        return {
            isValid: errors.length === 0,
            errors
        };
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setErrors({});
        const validationErrors = {};
        if (mode === 'register' && !name.trim()) {
            validationErrors.name = 'Name is required';
        }
        if (!email.trim()) {
            validationErrors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            validationErrors.email = 'Please enter a valid email address';
        }
        if (!password) {
            validationErrors.password = 'Password is required';
        } else if (mode === 'register') {
            const passwordValidation = validatePassword(password);
            if (!passwordValidation.isValid) {
                validationErrors.password = passwordValidation.errors.join('. ');
            }
        }
        if (mode === 'register') {
            if (!passwordConfirmation) {
                validationErrors.password_confirmation = 'Please confirm your password';
            } else if (password !== passwordConfirmation) {
                validationErrors.password_confirmation = 'Passwords do not match';
            }
        }
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        try {
            if (mode === 'register') {
                await onSubmit({
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation
                });
            } else {
                await onSubmit({
                    email,
                    password
                });
            }
        } catch (error) {
            const err = error;
            if (err.response?.data?.errors) {
                const apiErrors = {};
                Object.keys(err.response.data.errors).forEach((key)=>{
                    const messages = err.response?.data?.errors?.[key];
                    if (messages && messages.length > 0) {
                        apiErrors[key] = messages[0];
                    }
                });
                setErrors(apiErrors);
            } else {
                setErrors({
                    general: err.response?.data?.message || 'An error occurred'
                });
            }
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        className: "space-y-3 sm:space-y-4",
        children: [
            errors.general && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3 bg-blue-600 rounded-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-red-700 font-medium text-sm",
                    children: errors.general
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                    lineNumber: 130,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 129,
                columnNumber: 9
            }, this),
            mode === 'register' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "name",
                        className: "block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide",
                        children: "Name"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 140,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                id: "name",
                                value: name,
                                onChange: (e)=>setName(e.target.value),
                                className: `w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.name ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'}`,
                                placeholder: "Your name",
                                disabled: isLoading
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 141,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 139,
                        columnNumber: 11
                    }, this),
                    errors.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs text-red-600 font-medium",
                        children: errors.name
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 152,
                        columnNumber: 27
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 135,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "email",
                        className: "block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide",
                        children: "Email"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "email",
                                id: "email",
                                value: email,
                                onChange: (e)=>setEmail(e.target.value),
                                className: `w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.email ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'}`,
                                placeholder: "your@email.com",
                                disabled: isLoading
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 162,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    errors.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs text-red-600 font-medium",
                        children: errors.email
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 173,
                        columnNumber: 26
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "password",
                        className: "block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide",
                        children: "Password"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "password",
                                id: "password",
                                value: password,
                                onChange: (e)=>setPassword(e.target.value),
                                className: `w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.password ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'}`,
                                placeholder: mode === 'register' ? 'Min. 8 characters' : 'Your password',
                                disabled: isLoading
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this),
                    errors.password && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs text-red-600 font-medium",
                        children: errors.password
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 193,
                        columnNumber: 29
                    }, this),
                    mode === 'register' && !errors.password && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 p-3 bg-gray-50 border-2 border-gray-200 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] font-bold text-gray-700 mb-1.5 uppercase tracking-wide",
                                children: "Password requirements:"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 196,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-gray-600 font-medium",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            password.length >= 8 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-3 h-3 text-green-600"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 200,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                className: "w-3 h-3 text-gray-300"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 202,
                                                columnNumber: 19
                                            }, this),
                                            "At least 8 characters"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                        lineNumber: 198,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            /[A-Z]/.test(password) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-3 h-3 text-green-600"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 208,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                className: "w-3 h-3 text-gray-300"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 210,
                                                columnNumber: 19
                                            }, this),
                                            "One uppercase letter"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                        lineNumber: 206,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            /[a-z]/.test(password) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-3 h-3 text-green-600"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 216,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                className: "w-3 h-3 text-gray-300"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 218,
                                                columnNumber: 19
                                            }, this),
                                            "One lowercase letter"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                        lineNumber: 214,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-1.5",
                                        children: [
                                            /[0-9]/.test(password) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-3 h-3 text-green-600"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 224,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                className: "w-3 h-3 text-gray-300"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 226,
                                                columnNumber: 19
                                            }, this),
                                            "One number"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                        lineNumber: 222,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "flex items-center gap-1.5 col-span-2",
                                        children: [
                                            /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                className: "w-3 h-3 text-green-600"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 232,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                className: "w-3 h-3 text-gray-300"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                                lineNumber: 234,
                                                columnNumber: 19
                                            }, this),
                                            "One special character"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                        lineNumber: 230,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this),
            mode === 'register' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "password_confirmation",
                        className: "block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide",
                        children: "Confirm Password"
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 245,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 249,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "password",
                                id: "password_confirmation",
                                value: passwordConfirmation,
                                onChange: (e)=>setPasswordConfirmation(e.target.value),
                                className: "w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm border-gray-300 hover:border-blue-300",
                                placeholder: "Confirm your password",
                                disabled: isLoading
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                                lineNumber: 250,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                        lineNumber: 248,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 244,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                disabled: isLoading,
                className: "w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors",
                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                            lineNumber: 270,
                            columnNumber: 13
                        }, this),
                        "Processing..."
                    ]
                }, void 0, true) : mode === 'login' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__["LogIn"], {
                            className: "w-5 h-5 mr-2"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                            lineNumber: 275,
                            columnNumber: 13
                        }, this),
                        "Sign In"
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: "Create Account"
                }, void 0, false)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: onToggleMode,
                    className: "text-blue-600 hover:text-blue-700 font-medium text-xs transition-colors",
                    disabled: isLoading,
                    children: mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                    lineNumber: 286,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
                lineNumber: 285,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Modal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
'use client';
;
;
;
function Modal({ isOpen, onClose, title, children }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return ()=>{
            document.body.style.overflow = 'unset';
        };
    }, [
        isOpen
    ]);
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/50 backdrop-blur-xs",
                onClick: onClose
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative bg-white rounded-lg max-w-[500px] w-[90%]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between py-2 px-4 border-b border-blue-100",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl sm:text-2xl font-black",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                className: "p-2 sm:p-3 text-gray-400 hover:text-gray-600 transition-colors hover:bg-gray-200 rounded-md",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-4 h-4 sm:w-5 sm:h-5"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 sm:p-4 lg:p-4 overflow-y-auto max-h-[calc(90vh-80px)]",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TodoDetailModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/calendar.js [app-ssr] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/leaf.js [app-ssr] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$Modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
function TodoDetailModal({ todo, onClose }) {
    const formatDate = (dateString)=>{
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    const getFileUrl = (filePath)=>{
        return `${API_BASE_URL}/storage/${filePath}`;
    };
    const getPriorityConfig = (priority)=>{
        switch(priority){
            case 'high':
                return {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"],
                    gradient: 'bg-red-600/20',
                    bgGradient: 'bg-red-50/20',
                    textColor: 'text-red-700',
                    label: 'High Priority',
                    border: 'border-red-600'
                };
            case 'medium':
                return {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
                    gradient: 'bg-yellow-500/20',
                    bgGradient: 'bg-yellow-50/20',
                    textColor: 'text-yellow-700',
                    label: 'Medium Priority',
                    border: 'border-yellow-600'
                };
            default:
                return {
                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"],
                    gradient: 'bg-green-600/20',
                    bgGradient: 'bg-green-50/20',
                    textColor: 'text-green-700',
                    label: 'Low Priority',
                    border: 'border-green-600'
                };
        }
    };
    const priorityConfig = getPriorityConfig(todo.priority);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$Modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        isOpen: true,
        onClose: onClose,
        title: "Task Details",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center gap-3",
                    children: [
                        todo.is_completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 px-4 py-2 bg-green-100 border-1 border-green-600 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                    className: "w-5 h-5 text-green-600"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-sm text-green-700",
                                    children: "Completed"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 73,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 px-4 py-2 bg-yellow-100 border-1 border-yellow-600 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                    className: "w-5 h-5 text-yellow-600"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 79,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-sm text-yellow-700",
                                    children: "In Progress"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 80,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 78,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex items-center gap-2 px-4 py-2 ${priorityConfig.bgGradient} border-1 ${priorityConfig.gradient} ${priorityConfig.border} rounded-lg`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(priorityConfig.icon, {
                                    className: `w-5 h-5 ${priorityConfig.textColor}`
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `font-bold text-sm ${priorityConfig.textColor}`,
                                    children: priorityConfig.label
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 86,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 84,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                    lineNumber: 71,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: `text-2xl sm:text-3xl font-black leading-tight ${todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'}`,
                        children: todo.title
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                        lineNumber: 91,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                    lineNumber: 90,
                    columnNumber: 11
                }, this),
                todo.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block text-xs font-bold text-gray-700 uppercase tracking-wide mb-3",
                            children: "Description"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 100,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 rounded-lg bg-gray-50 border-1 border-gray-200",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-wrap",
                                children: todo.description
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                lineNumber: 104,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 103,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                    lineNumber: 99,
                    columnNumber: 13
                }, this),
                todo.file_path && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block text-xs font-bold text-gray-700 uppercase tracking-wide mb-3",
                            children: "Attached File"
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 113,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: getFileUrl(todo.file_path),
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "inline-flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors border-1 border-blue-600",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                    className: "w-5 h-5"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 122,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "View PDF Document"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 123,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 124,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 116,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                    lineNumber: 112,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 bg-gray-50 border-1 border-gray-200 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                            className: "w-5 h-5 text-gray-600"
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                            lineNumber: 132,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-xs font-bold text-gray-700 uppercase tracking-wide",
                                            children: "Created"
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                            lineNumber: 133,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 131,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-semibold text-gray-900",
                                    children: formatDate(todo.created_at)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 137,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 130,
                            columnNumber: 13
                        }, this),
                        todo.created_at !== todo.updated_at && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 bg-gray-50 border-1 border-gray-200 rounded-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                            className: "w-5 h-5 text-gray-600"
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                            lineNumber: 145,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-xs font-bold text-gray-700 uppercase tracking-wide",
                                            children: "Last Updated"
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                            lineNumber: 146,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 144,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-semibold text-gray-900",
                                    children: formatDate(todo.updated_at)
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                                    lineNumber: 150,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                            lineNumber: 143,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
                    lineNumber: 129,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
            lineNumber: 70,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx",
        lineNumber: 65,
        columnNumber: 7
    }, this);
}
}),
"[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$todo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListTodo$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/list-todo.js [app-ssr] (ecmascript) <export default as ListTodo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/layout-grid.js [app-ssr] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__List$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/list.js [app-ssr] (ecmascript) <export default as List>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/lib/api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/lib/auth.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoCardGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/TodoCardGrid.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/TodoForm.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$AuthForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/AuthForm.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$Modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/Modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoDetailModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/LB-projects/Test-Task/Todo-list-update/components/TodoDetailModal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
function Home() {
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [authMode, setAuthMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('login');
    const [todos, setTodos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showEditModal, setShowEditModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showAddModal, setShowAddModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingTodo, setEditingTodo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [viewingTodo, setViewingTodo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [priorityFilter, setPriorityFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [layout, setLayout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('list');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        initializeApp();
    }, []);
    const initializeApp = async ()=>{
        try {
            __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].initAuth();
            const token = __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].getToken();
            if (token) {
                const currentUser = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].me();
                setUser(currentUser);
                await fetchTodos();
            }
        } catch  {
            __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].removeToken();
            setUser(null);
        } finally{
            setIsLoading(false);
        }
    };
    const fetchTodos = async ()=>{
        try {
            const data = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].getAll();
            setTodos(data);
        } catch (err) {
            const error = err;
            setError(error.response?.data?.message || 'Failed to fetch todos');
        }
    };
    const handleAuth = async (data)=>{
        setIsSubmitting(true);
        setError(null);
        try {
            let response;
            if (authMode === 'login') {
                response = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].login(data.email, data.password);
            } else {
                response = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].register(data.name || '', data.email, data.password, data.password_confirmation || '');
            }
            if (response.data) {
                __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].setToken(response.data.token);
                setUser(response.data.user);
                await fetchTodos();
            }
        } catch (error) {
            throw error;
        } finally{
            setIsSubmitting(false);
        }
    };
    const handleLogout = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].logout();
        } catch  {} finally{
            __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["authApi"].removeToken();
            setAuthMode('login');
            setUser(null);
            setTodos([]);
        }
    };
    const handleCreate = async (formData)=>{
        setIsSubmitting(true);
        try {
            const newTodo = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].create(formData);
            setTodos([
                newTodo,
                ...todos
            ]);
            setShowAddModal(false);
        } catch (err) {
            throw err;
        } finally{
            setIsSubmitting(false);
        }
    };
    const handleToggle = async (id, completed)=>{
        const formData = new FormData();
        formData.append('is_completed', completed ? '1' : '0');
        try {
            const updatedTodo = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].update(id, formData);
            setTodos(todos.map((todo)=>todo.id === id ? updatedTodo : todo));
        } catch (err) {
            const error = err;
            setError(error.response?.data?.message || 'Failed to update todo');
        }
    };
    const handleEdit = (todo)=>{
        setEditingTodo(todo);
        setShowEditModal(true);
    };
    const handleView = (todo)=>{
        setViewingTodo(todo);
    };
    const handleUpdate = async (formData)=>{
        if (!editingTodo) return;
        setIsSubmitting(true);
        try {
            const updatedTodo = await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].update(editingTodo.id, formData);
            setTodos(todos.map((todo)=>todo.id === editingTodo.id ? updatedTodo : todo));
            setShowEditModal(false);
            setEditingTodo(null);
        } finally{
            setIsSubmitting(false);
        }
    };
    const handleDelete = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].delete(id);
            setTodos(todos.filter((todo)=>todo.id !== id));
        } catch (err) {
            const error = err;
            setError(error.response?.data?.message || 'Failed to delete todo');
        }
    };
    const filteredTodos = todos.filter((todo)=>{
        if (filter === 'active' && todo.is_completed) return false;
        if (filter === 'completed' && !todo.is_completed) return false;
        if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false;
        return true;
    });
    const totalTodos = todos.length;
    const completedTodos = todos.filter((todo)=>todo.is_completed).length;
    const activeTodos = totalTodos - completedTodos;
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-white flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-16 h-16 border-4 border-gray-200 rounded-lg"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 179,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 180,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-black font-medium mt-6",
                        children: "Loading..."
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 182,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 177,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
            lineNumber: 176,
            columnNumber: 7
        }, this);
    }
    if (!user) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-white flex items-center justify-center p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "inline-block p-3 bg-blue-600 rounded-lg mb-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$todo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListTodo$3e$__["ListTodo"], {
                                    className: "w-8 h-8 text-white"
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                    lineNumber: 194,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 193,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-black text-blue-600 mb-1",
                                children: "Todo List"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 196,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-600 font-medium",
                                children: authMode === 'login' ? 'Welcome back!' : 'Create your account'
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white border-2 border-gray-200 rounded-lg p-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$AuthForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            mode: authMode,
                            onSubmit: handleAuth,
                            onToggleMode: ()=>setAuthMode(authMode === 'login' ? 'register' : 'login'),
                            isLoading: isSubmitting
                        }, void 0, false, {
                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                            lineNumber: 205,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 191,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
            lineNumber: 190,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bg-white border-b-2 border-gray-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-2 sm:py-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-row items-start justify-between gap-3 sm:gap-4 py-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 sm:gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-1.5 sm:p-2 bg-blue-600 rounded-lg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$todo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListTodo$3e$__["ListTodo"], {
                                            className: "w-5 h-5 sm:w-6 sm:h-6 text-white"
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 223,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-xl sm:text-2xl font-black text-blue-600",
                                                children: "Todo List"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 227,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs sm:text-sm text-gray-600 font-medium",
                                                children: [
                                                    "Welcome, ",
                                                    user.name,
                                                    "!"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 230,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 222,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowAddModal(true),
                                        className: "flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/90 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors border-1 border-blue-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 239,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden sm:inline",
                                                children: "Add Task"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 240,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 235,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleLogout,
                                        className: "flex items-center justify-center gap-2 px-3 py-2 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-colors border-1 border-red-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 246,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden sm:inline",
                                                children: "Logout"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 247,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 242,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 234,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                    lineNumber: 220,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
                children: [
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-red-700 font-medium",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 257,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setError(null),
                                className: "text-red-700 hover:text-red-900 text-2xl font-bold transition-colors",
                                children: "×"
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 258,
                                columnNumber: 14
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 256,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-blue-600/90 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3 sm:mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-2 sm:p-3 bg-blue-100 rounded-lg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$todo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListTodo$3e$__["ListTodo"], {
                                                    className: "w-6 h-6 sm:w-8 sm:h-8 text-blue-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 271,
                                                    columnNumber: 18
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 270,
                                                columnNumber: 16
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider",
                                                        children: "Total"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 274,
                                                        columnNumber: 18
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-4xl sm:text-5xl font-black text-black mt-1",
                                                        children: totalTodos
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 275,
                                                        columnNumber: 18
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 273,
                                                columnNumber: 16
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 269,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 bg-gray-200 rounded-full overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full bg-blue-600/90 rounded-lg",
                                            style: {
                                                width: '100%'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 279,
                                            columnNumber: 16
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 278,
                                        columnNumber: 14
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 268,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-yellow-600/70 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3 sm:mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-2 sm:p-3 bg-yellow-100 rounded-lg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                    className: "w-6 h-6 sm:w-8 sm:h-8 text-yellow-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 286,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 285,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider",
                                                        children: "Active"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-4xl sm:text-5xl font-black text-black mt-1",
                                                        children: activeTodos
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 288,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 bg-gray-200 rounded-full overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full bg-yellow-600/70 rounded-full transition-all duration-500",
                                            style: {
                                                width: totalTodos > 0 ? `${activeTodos / totalTodos * 100}%` : '0%'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 294,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 293,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 283,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-green-600/70 transition-colors sm:col-span-2 lg:col-span-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3 sm:mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-2 sm:p-3 bg-green-100 rounded-lg",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "w-6 h-6 sm:w-8 sm:h-8 text-green-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 304,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 303,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider",
                                                        children: "Completed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-4xl sm:text-5xl font-black text-black mt-1",
                                                        children: completedTodos
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 306,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 302,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 bg-gray-200 rounded-full overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full bg-green-600/70 rounded-full transition-all duration-500",
                                            style: {
                                                width: totalTodos > 0 ? `${completedTodos / totalTodos * 100}%` : '0%'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 312,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 311,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 301,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 267,
                        columnNumber: 10
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-6 bg-white border-1 border-gray-200 rounded-lg p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-bold text-gray-900",
                                                        children: "Organize Your Tasks"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 324,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-gray-600",
                                                        children: "Filter by priority and customize your view"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 325,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 323,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-semibold text-gray-700",
                                                        children: "VIEW:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 329,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-1 bg-gray-100 border border-gray-300 rounded-lg p-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>setLayout('grid'),
                                                                className: `px-3 py-2 rounded transition-all ${layout === 'grid' ? 'bg-blue-600/90 text-white shadow-sm rounded-md' : 'text-gray-600 hover:bg-gray-200'}`,
                                                                title: "Grid View",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                    lineNumber: 340,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 331,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>setLayout('list'),
                                                                className: `px-3 py-2 rounded transition-all ${layout === 'list' ? 'bg-blue-600/90 text-white shadow-sm rounded-md' : 'text-gray-600 hover:bg-gray-200'}`,
                                                                title: "List View",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__List$3e$__["List"], {
                                                                    className: "w-4 h-4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                    lineNumber: 351,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 342,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 330,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 328,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 322,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide",
                                                children: "Priority Level"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 358,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setPriorityFilter('all'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all ${priorityFilter === 'all' ? 'bg-blue-600/90 text-white border-1 border-blue-600' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'}`,
                                                        children: "All Tasks"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 362,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setPriorityFilter('high'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all ${priorityFilter === 'high' ? 'bg-red-600/60 text-white border-1 border-red-600' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'}`,
                                                        children: "High"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 373,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setPriorityFilter('medium'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all ${priorityFilter === 'medium' ? 'bg-yellow-600/60 text-white border-1 border-yellow-600' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'}`,
                                                        children: "Medium"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 384,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setPriorityFilter('low'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all ${priorityFilter === 'low' ? 'bg-green-600/60 text-white border-1 border-green-600' : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'}`,
                                                        children: "Low"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 395,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 361,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 357,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide",
                                                children: "Task Status"
                                            }, void 0, false, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 409,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setFilter('all'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${filter === 'all' ? 'bg-blue-600/90 text-white border-1 border-blue-600' : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$todo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ListTodo$3e$__["ListTodo"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 422,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "All Tasks"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 423,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 421,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-lg font-black",
                                                                children: totalTodos
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 425,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 413,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setFilter('active'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${filter === 'active' ? 'bg-blue-600/90 text-white border-1 border-blue-600' : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 437,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Active"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 438,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 436,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-lg font-black",
                                                                children: activeTodos
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 440,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 428,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setFilter('completed'),
                                                        className: `px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${filter === 'completed' ? 'bg-blue-600/90 text-white border-1 border-blue-600' : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 452,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: "Completed"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                        lineNumber: 453,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 451,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-lg font-black",
                                                                children: completedTodos
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 455,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 443,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                lineNumber: 412,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                        lineNumber: 408,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 321,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: filteredTodos.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white border-2 border-gray-200 rounded-lg p-16 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-3xl font-black text-black mb-3",
                                            children: [
                                                filter === 'all' && priorityFilter === 'all' && 'No todos yet',
                                                filter === 'active' && priorityFilter === 'all' && 'No active todos',
                                                filter === 'completed' && priorityFilter === 'all' && 'No completed todos',
                                                priorityFilter !== 'all' && `No ${priorityFilter} priority ${filter === 'all' ? 'tasks' : filter + ' tasks'} found`
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 464,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 text-lg",
                                            children: [
                                                filter === 'all' && priorityFilter === 'all' && 'Click the "Add Task" button to create your first task.',
                                                filter === 'active' && priorityFilter === 'all' && 'Amazing! All your tasks are completed.',
                                                filter === 'completed' && priorityFilter === 'all' && 'Complete some tasks to see them here.',
                                                priorityFilter !== 'all' && filter === 'all' && `No ${priorityFilter} priority tasks yet. Try creating one or changing filters.`,
                                                priorityFilter !== 'all' && filter !== 'all' && `No ${priorityFilter} priority tasks in ${filter} status.`
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 470,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                    lineNumber: 463,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5' : layout === 'compact' ? 'space-y-2' : 'space-y-4 sm:space-y-5',
                                    children: filteredTodos.map((todo)=>layout === 'compact' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "group bg-white/90 p-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleToggle(todo.id, !todo.is_completed),
                                                    className: "flex-shrink-0",
                                                    children: todo.is_completed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                        className: "w-5 h-5 text-green-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 497,
                                                        columnNumber: 28
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                        className: "w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 499,
                                                        columnNumber: 28
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 492,
                                                    columnNumber: 24
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 min-w-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: `font-semibold truncate ${todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'}`,
                                                        children: todo.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                        lineNumber: 504,
                                                        columnNumber: 26
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 503,
                                                    columnNumber: 24
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `px-2 py-1 rounded text-xs font-bold uppercase ${todo.priority === 'high' ? 'bg-red-100 text-red-700' : todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`,
                                                    children: todo.priority
                                                }, void 0, false, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 511,
                                                    columnNumber: 24
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleEdit(todo),
                                                            className: "p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 526,
                                                                columnNumber: 28
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                            lineNumber: 522,
                                                            columnNumber: 26
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleDelete(todo.id),
                                                            className: "p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                className: "w-4 h-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                                lineNumber: 532,
                                                                columnNumber: 28
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                            lineNumber: 528,
                                                            columnNumber: 26
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                                    lineNumber: 521,
                                                    columnNumber: 24
                                                }, this)
                                            ]
                                        }, todo.id, true, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 488,
                                            columnNumber: 22
                                        }, this) : layout === 'grid' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoCardGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            todo: todo,
                                            onToggle: handleToggle,
                                            onEdit: handleEdit,
                                            onDelete: handleDelete,
                                            onView: handleView,
                                            getFileUrl: __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].getFileUrl
                                        }, todo.id, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 537,
                                            columnNumber: 22
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            todo: todo,
                                            onToggle: handleToggle,
                                            onEdit: handleEdit,
                                            onDelete: handleDelete,
                                            onView: handleView,
                                            getFileUrl: __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["todoApi"].getFileUrl
                                        }, todo.id, false, {
                                            fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                            lineNumber: 547,
                                            columnNumber: 22
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                    lineNumber: 479,
                                    columnNumber: 16
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                                lineNumber: 461,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                        lineNumber: 320,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 254,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$Modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showAddModal,
                onClose: ()=>setShowAddModal(false),
                title: "Add New Todo",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onSubmit: handleCreate,
                    submitButtonText: "Save",
                    isLoading: isSubmitting
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                    lineNumber: 569,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 564,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$Modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isOpen: showEditModal,
                onClose: ()=>{
                    setShowEditModal(false);
                    setEditingTodo(null);
                },
                title: "Edit Todo",
                children: editingTodo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onSubmit: handleUpdate,
                    initialData: {
                        title: editingTodo.title,
                        description: editingTodo.description || '',
                        is_completed: editingTodo.is_completed,
                        priority: editingTodo.priority
                    },
                    submitButtonText: "Update",
                    isLoading: isSubmitting
                }, void 0, false, {
                    fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                    lineNumber: 585,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 576,
                columnNumber: 7
            }, this),
            viewingTodo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$LB$2d$projects$2f$Test$2d$Task$2f$Todo$2d$list$2d$update$2f$components$2f$TodoDetailModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                todo: viewingTodo,
                onClose: ()=>setViewingTodo(null)
            }, void 0, false, {
                fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
                lineNumber: 600,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/LB-projects/Test-Task/Todo-list-update/app/page.tsx",
        lineNumber: 218,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8930b8ff._.js.map