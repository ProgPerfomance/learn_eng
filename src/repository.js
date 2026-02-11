const fs = require('fs');
const path = require('path');
const { modules: defaultModules } = require('./sampleData');

const DB_FILE = path.join(__dirname, '..', 'data.json');

function initializeStorage() {
  if (!fs.existsSync(DB_FILE)) {
    saveModules(defaultModules);
  }
}

function loadModules() {
  initializeStorage();
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function saveModules(modules) {
  fs.writeFileSync(DB_FILE, JSON.stringify(modules, null, 2), 'utf-8');
}

function getModuleById(moduleId) {
  const modules = loadModules();
  return modules.find((item) => item.id === moduleId) || null;
}

function updateModule(updatedModule) {
  const modules = loadModules();
  const index = modules.findIndex((item) => item.id === updatedModule.id);
  if (index === -1) return false;

  modules[index] = updatedModule;
  saveModules(modules);
  return true;
}

module.exports = {
  DB_FILE,
  initializeStorage,
  loadModules,
  saveModules,
  getModuleById,
  updateModule,
};
