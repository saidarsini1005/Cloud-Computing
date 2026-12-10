import { useEffect, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, FileWarning, ScrollText } from "lucide-react";
import { quickJumps } from "./cloudComputingData.js";

const pdfUrl = "/Cloud_computing_coursematerial.pdf";
const maxPage = 77;

export default function DualPdfReader() {
  const [mode, setMode] = useState("book");
  const [page, setPage] = useState(1);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch(pdfUrl, { method: "HEAD", signal: controller.signal })
      .then((response) => {
        const contentType = response.headers.get("content-type") || "";
        setAvailable(response.ok && contentType.includes("pdf"));
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setAvailable(false);
        }
      });
    return () => controller.abort();
  }, []);

  const showError = () => setAvailable(false);
  const leftPage = page;
  const rightPage = Math.min(maxPage, leftPage + 1);
  const pageUrl = (pageNumber) => `${pdfUrl}#page=${pageNumber}&view=FitH`;

  return (
    <section className="content-card pdf-reader" id="course-reader">
      <div className="section-heading-row reader-heading"><div><p className="eyebrow">FIELD ARCHIVE · 77 PAGES</p><h2 className="section-title">Course material</h2></div>
        <div className="reader-toggle" role="group" aria-label="PDF reader view">
          <button type="button" className={mode === "book" ? "selected" : ""} onClick={() => setMode("book")} aria-pressed={mode === "book"}><BookOpen size={15} /> View 1 · Book flip</button>
          <button type="button" className={mode === "scroll" ? "selected" : ""} onClick={() => setMode("scroll")} aria-pressed={mode === "scroll"}><ScrollText size={15} /> View 2 · Continuous</button>
        </div>
      </div>
      <div className="reader-layout">
        <aside className="reader-jumps"><span>UNIT JUMP</span>{quickJumps.map((jump) => <button key={jump.id} type="button" className={page >= jump.page && page <= jump.endPage ? "active" : ""} onClick={() => setPage(jump.page)}>{jump.title}<small>p. {jump.page}</small></button>)}</aside>
        <div className="reader-main">
          {!available && <div className="reader-missing" role="status"><FileWarning size={22} /><div><strong>Course PDF not found</strong><p>Add <code>Cloud_computing_coursematerial.pdf</code> to the app's <code>public</code> folder to enable the embedded reader. The page navigation remains available.</p></div></div>}
          {mode === "book" ? (
            <div className="book-view">
              <div className="book-spread">
                {[leftPage, rightPage].map((number) => (
                  <div className="book-page" key={number}><span className="page-number">PAGE {number}</span>{available && <iframe title={`Course material page ${number}`} src={pageUrl(number)} onError={showError} loading="lazy" />}</div>
                ))}
              </div>
              <div className="reader-pagination">
                <button type="button" className="button button-quiet" onClick={() => setPage(Math.max(1, leftPage - 2))} disabled={leftPage <= 1}><ChevronLeft size={16} /> Previous spread</button>
                <span>Pages {leftPage}–{rightPage} / {maxPage}</span>
                <button type="button" className="button button-quiet" onClick={() => setPage(Math.min(maxPage, leftPage + 2))} disabled={leftPage >= maxPage - 1}>Next spread <ChevronRight size={16} /></button>
              </div>
            </div>
          ) : (
            <div className="continuous-view">
              {available ? <iframe title="Continuous Cloud Computing course material" src={`${pdfUrl}#view=FitH`} onError={showError} loading="lazy" /> : <div className="continuous-placeholder"><FileWarning size={28} /><p>Continuous PDF view will be available when the course material is added to <code>public</code>.</p></div>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
