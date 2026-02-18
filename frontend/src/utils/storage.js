const STORAGE_KEYS = {
  QR_HISTORY: 'qr_history',
  USER_PREFS: 'user_prefs'
}

const MAX_HISTORY_ITEMS = 50

export const storage = {
  /**
   * Get QR generation history
   * @returns {Array} History array
   */
  getHistory: () => {
    try {
      const history = localStorage.getItem(STORAGE_KEYS.QR_HISTORY)
      return history ? JSON.parse(history) : []
    } catch (error) {
      console.error('Error reading history:', error)
      return []
    }
  },

  /**
   * Save QR to history
   * @param {Object} qrItem - QR code item to save
   */
  saveToHistory: (qrItem) => {
    try {
      const history = storage.getHistory()
      
      // Add new item to beginning
      const newHistory = [
        {
          id: Date.now().toString(),
          ...qrItem,
          createdAt: new Date().toISOString()
        },
        ...history
      ]

      // Keep only latest MAX_HISTORY_ITEMS
      const trimmedHistory = newHistory.slice(0, MAX_HISTORY_ITEMS)

      localStorage.setItem(STORAGE_KEYS.QR_HISTORY, JSON.stringify(trimmedHistory))
      return trimmedHistory
    } catch (error) {
      console.error('Error saving to history:', error)
      return []
    }
  },

  /**
   * Delete item from history
   * @param {string} id - Item ID
   */
  deleteFromHistory: (id) => {
    try {
      const history = storage.getHistory()
      const newHistory = history.filter(item => item.id !== id)
      localStorage.setItem(STORAGE_KEYS.QR_HISTORY, JSON.stringify(newHistory))
      return newHistory
    } catch (error) {
      console.error('Error deleting from history:', error)
      return []
    }
  },

  /**
   * Clear all history
   */
  clearHistory: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.QR_HISTORY)
    } catch (error) {
      console.error('Error clearing history:', error)
    }
  },

  /**
   * Get user preferences
   * @returns {Object} User preferences
   */
  getPreferences: () => {
    try {
      const prefs = localStorage.getItem(STORAGE_KEYS.USER_PREFS)
      return prefs ? JSON.parse(prefs) : {}
    } catch (error) {
      console.error('Error reading preferences:', error)
      return {}
    }
  },

  /**
   * Save user preferences
   * @param {Object} prefs - Preferences to save
   */
  savePreferences: (prefs) => {
    try {
      const currentPrefs = storage.getPreferences()
      const newPrefs = { ...currentPrefs, ...prefs }
      localStorage.setItem(STORAGE_KEYS.USER_PREFS, JSON.stringify(newPrefs))
    } catch (error) {
      console.error('Error saving preferences:', error)
    }
  }
}
