import { useHistory } from '../context/HistoryContext';
import { motion } from 'framer-motion';
import { HiTrash, HiDownload } from 'react-icons/hi';
import { useDownload } from '../hooks/useDownload';

const HistoryPage = () => {
  const { history, removeFromHistory, clearHistory } = useHistory();
  const { downloadQR } = useDownload();

  if (!history || history.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">QR Code History</h1>
          <p className="text-gray-600 dark:text-gray-400">No QR codes generated yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">History</h1>
          <button onClick={clearHistory} className="btn-secondary">
            Clear All
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <motion.div
              key={item.id}
              className="glass-card p-4 rounded-xl"
              whileHover={{ scale: 1.02 }}
            >
              <img src={item.qrCode} alt="QR" className="w-full mb-4 rounded" />
              <p className="font-medium mb-2">{item.type.toUpperCase()}</p>
              <p className="text-sm text-gray-500 mb-4">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => downloadQR(item.qrCode, `qr-${item.id}.png`)}
                  className="btn-primary flex-1 text-sm py-2"
                >
                  <HiDownload />
                </button>
                <button 
                  onClick={() => removeFromHistory(item.id)}
                  className="btn-secondary text-sm py-2"
                >
                  <HiTrash />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
