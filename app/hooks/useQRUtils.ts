export const useQRUtils = () => {
  const downloadQR = (qrImage: string, transactionId: string) => {
    if (!qrImage) return;

    const link = document.createElement('a');
    link.href = qrImage;
    link.download = `qr-${transactionId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyTransactionId = (transactionId: string) => {
    if (!transactionId) return;

    navigator.clipboard.writeText(transactionId)
      .then(() => {
        alert('ID de transacción copiado al portapapeles');
      })
      .catch(err => {
        console.error('Error al copiar: ', err);
      });
  };

  return {
    downloadQR,
    copyTransactionId
  };
};