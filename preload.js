const { contextBridge, ipcRenderer } = require('electron');

// Expose Yahoo Finance API to renderer process
contextBridge.exposeInMainWorld('yahooFinance', {
  getQuote: (symbol) => ipcRenderer.invoke('yahoo:getQuote', symbol),
  getProfile: (symbol) => ipcRenderer.invoke('yahoo:getProfile', symbol),
  getHistorical: (symbol, options) => ipcRenderer.invoke('yahoo:getHistorical', symbol, options),
  getFinancials: (symbol) => ipcRenderer.invoke('yahoo:getFinancials', symbol),
  getEarnings: (symbol) => ipcRenderer.invoke('yahoo:getEarnings', symbol),
  getRecommendations: (symbol) => ipcRenderer.invoke('yahoo:getRecommendations', symbol),
  getAllData: (symbol) => ipcRenderer.invoke('yahoo:getAllData', symbol),
  search: (query) => ipcRenderer.invoke('yahoo:search', query),
});
