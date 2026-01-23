import { useState, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PDFViewer({ file, title, hideControls = false, allowDownload = false }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
    setLoading(false);
  }, []);

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages || 1));
  };

  return (
    <div className="pdf-viewer-container">
      {title && <p className="pdf-title">{title}</p>}
      <div className="pdf-viewer">
        <div className="pdf-display">
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="pdf-loading">
                <div className="pdf-loading-spinner"></div>
              </div>
            }
          >
            <Page
              pageNumber={pageNumber}
              height={hideControls ? 500 : 380}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>

          {!loading && !hideControls && numPages > 1 && (
            <div className="pdf-click-zones">
              <div
                className="click-zone left"
                onClick={goToPrevPage}
                style={{ cursor: pageNumber <= 1 ? 'default' : 'pointer' }}
              >
                {pageNumber > 1 && (
                  <div className="zone-icon">‹</div>
                )}
              </div>
              <div
                className="click-zone right"
                onClick={goToNextPage}
                style={{ cursor: pageNumber >= numPages ? 'default' : 'pointer' }}
              >
                {pageNumber < numPages && (
                  <div className="zone-icon">›</div>
                )}
              </div>
            </div>
          )}
        </div>

        {numPages && !hideControls && numPages > 1 && (
          <div className="pdf-controls">
            <span className="pdf-info">
              Page {pageNumber} out of {numPages}
            </span>
          </div>
        )}
        {allowDownload && (
          <div className="pdf-download">
            <a href={file} download className="download-pdf-btn">
              Download PDF
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default PDFViewer;
