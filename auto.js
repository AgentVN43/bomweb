import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const moduleName = process.argv[2];

if (!moduleName) {
  console.error(
    "❌ Please provide a module name: node scaffold.js <module_name>"
  );
  process.exit(1);
}

const basePath = path.join(__dirname, "src", "modules", moduleName);

// Template nội dung file
const templates = {
  detail: `export default function Detail() {
  return <div>${moduleName} Detail</div>;
}
`,
  form: `export default function Form() {
  return <div>${moduleName} Form</div>;
}
`,
  pageIndex: `export default function ${capitalize(moduleName)}Page() {
  return <div>${capitalize(moduleName)} Page</div>;
}
`,
  api: `const api = {
  getAll: async () => {},
  getById: async (id) => {},
  create: async (data) => {},
  update: async (id, data) => {},
  delete: async (id) => {},
};

export default api;
`,
  moduleIndex: `// Export module entry
export { default as ${capitalize(moduleName)}Page } from "./pages";
`,
};

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`📂 Created: ${dirPath}`);
  }
}

function createFile(filePath, content) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
    console.log(`📄 Created: ${filePath}`);
  } else {
    console.log(`⚠️ Skipped (already exists): ${filePath}`);
  }
}

// Tạo thư mục chính và con
ensureDir(basePath);
ensureDir(path.join(basePath, "components"));
ensureDir(path.join(basePath, "pages"));
ensureDir(path.join(basePath, "services"));

// Tạo file
createFile(path.join(basePath, "components", "detail.jsx"), templates.detail);
createFile(path.join(basePath, "components", "form.jsx"), templates.form);
createFile(path.join(basePath, "pages", "index.jsx"), templates.pageIndex);
createFile(path.join(basePath, "services", "api.js"), templates.api);
createFile(path.join(basePath, "index.jsx"), templates.moduleIndex);

console.log("✅ Module scaffold complete!");
