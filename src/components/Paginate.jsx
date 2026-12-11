import ReactPaginateModule from "react-paginate"
const ReactPaginate = ReactPaginateModule.default ?? ReactPaginateModule
export const Pagination = ({ pageCount, handlePageChange }) => {

    return <ReactPaginate
        pageCount={pageCount}
        onPageChange={handlePageChange}
        containerClassName="pagination"
        activeClassName="selected"
        disabledClassName="disabled">

    </ReactPaginate>
}