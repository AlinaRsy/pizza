import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Categories from "../components/Categories";
import PizzaBlock from "../components/PizzaBlock/PizzaBlock";
import Skeleton from "../components/PizzaBlock/Skeloton";
import Sort from "../components/Sort";
import Pagination from "../components/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  setCategoryId,
  setCurrentPage,
  setFilters,
} from "../redux/slices/filterSlice";
import {fetchPizzas} from '../redux/slices/pizzasSlice';
import { useSearchParams } from "react-router";
export default function HomePage() {
  const dispatch = useDispatch(); //функция для изменения состояния
  const [searchParams, setSearchParams] = useSearchParams(); //хук для работы с URL

  const { categoryId, sortType, currentPage,searchValue } = useSelector(
    (state) => state.filterSlice,
  );
  const {pizzas, status, totalPages} = useSelector((state)=>state.pizzasSlice); // чтение данных из redux store
  //состояния для пагинации
  // const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 8; // по 4 пиццы на странице
  const onClickCategory = (id) => {
    dispatch(setCategoryId(id));
  };
  const onClickPagination = (selectedPage) => {
    dispatch(setCurrentPage(selectedPage));
    window.scrollTo(0, 0);
  };
  //чтение из URL
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    if (Object.keys(params).length > 0) {
      dispatch(setFilters({
        categoryId: params.categoryId,
        sortType: params.sortType,
        currentPage: params.currentPage,
        searchValue: params.searchValue,
      }));
    }
  }, []);
  useEffect(()=>{
    const params = {
      ...(categoryId !== 0 && {categoryId}),
      ...(sortType !== 0 && {sortType}),
      ...(currentPage !== 0 && {currentPage}),
      ...(searchValue !== '' && {searchValue})
    };
    setSearchParams(params);
  },[categoryId, sortType, currentPage, searchValue, setSearchParams]);
  
  const getPizzas = async () => {
      const sortMap = ["rating", "price", "title"];
      const params = {
        ...(categoryId !== 0 && { category: categoryId }),
        ...(searchValue && { search: searchValue }),
        sortBy: sortMap[sortType],
        page: currentPage,
        limit: itemsPerPage,
      };

      dispatch(fetchPizzas(params));
  };

  useEffect(() => {
    getPizzas();
  }, [categoryId, sortType, searchValue, currentPage]);

  useEffect(() => {
    dispatch(setCurrentPage(0));
  }, [categoryId, sortType, searchValue]);

  return (
    <div className="container">
      <div className="content__top">
        <Categories activeIndex={categoryId} setActiveIndex={onClickCategory} />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {status === 'loading' ? (
          [...new Array(6)].map((_, index) => <Skeleton key={index} />)
        ) : pizzas.length > 0 ? (
          pizzas.map((pizza) =><PizzaBlock key={pizza.id} {...pizza} />)
        ) : (
          <div className="content__empty">
            <h3>Пиццы не найдены</h3>
          </div>
        )}
      </div>
      {status === 'success' && totalPages > 1 && (
        <Pagination
          pageCount={totalPages}
          onPageChange={onClickPagination}
          forcePage={currentPage}
        />
      )}
    </div>
  );
}
