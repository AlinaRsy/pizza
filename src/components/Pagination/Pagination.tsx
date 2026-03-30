import s from './Pagination.module.css';
import ReactPaginate from 'react-paginate';

export default function Pagination({ pageCount, onPageChange, forcePage }){
    // Если страниц меньше 2, не показываем пагинацию
    if (pageCount < 2) return null;
    
    return(
        <ReactPaginate 
            className={s.pagination}
            breakLabel="..."
            nextLabel=">"
            onPageChange={(e) => onPageChange(e.selected)}
            pageRangeDisplayed={8}
            pageCount={pageCount}
            previousLabel="<"
            forcePage={forcePage} // Добавьте этот пропс
            renderOnZeroPageCount={null}
        />
    )
}