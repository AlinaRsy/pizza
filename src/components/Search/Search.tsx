import { useCallback, useRef, useState } from "react";
import s from "./Search.module.css";
import debounce from 'lodash.debounce'
import { useDispatch, useSelector } from "react-redux";
import {setSearchValue} from '../../redux/slices/filterSlice'
export default function Search() {
  const dispatch = useDispatch();
  const [value,setValue] = useState('');
  const {searchValue } = useSelector(state=>state.filterSlice);
  const inputRef = useRef();
  const searchDebounce = useCallback(
    debounce((str)=>{
      dispatch(setSearchValue(str));
    },1000), [],
  );

  const handleClear = () => {
    setValue('');
    dispatch(setSearchValue(''));
    inputRef.current.focus();
  }
  const handleChange = (e) => {
    setValue(e.target.value);
    searchDebounce(e.target.value);
  }
  return (
    <div className={s.search__container}>
      <svg
        className={s.search__icon}
        width="24px"
        height="24px"
        viewBox="0 0 24 24"
        fill="none"
        opacity="0.3"
      >
        <g id="style=stroke">
          <g id="search">
            <path
              id="vector (Stroke)"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.7464 16.7464C17.0393 16.4535 17.5142 16.4535 17.8071 16.7464L21.7677 20.707C22.0606 20.9999 22.0606 21.4748 21.7677 21.7677C21.4748 22.0606 20.9999 22.0606 20.707 21.7677L16.7464 17.8071C16.4535 17.5142 16.4535 17.0393 16.7464 16.7464Z"
              fill="#000000"
            />
            <path
              id="vector (Stroke)_2"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.0529 18.6058C15.2243 18.6058 18.6058 15.2243 18.6058 11.0529C18.6058 6.88155 15.2243 3.5 11.0529 3.5C6.88155 3.5 3.5 6.88155 3.5 11.0529C3.5 15.2243 6.88155 18.6058 11.0529 18.6058ZM11.0529 20.1058C16.0527 20.1058 20.1058 16.0527 20.1058 11.0529C20.1058 6.05312 16.0527 2 11.0529 2C6.05312 2 2 6.05312 2 11.0529C2 16.0527 6.05312 20.1058 11.0529 20.1058Z"
              fill="#000000"
            />
          </g>
        </g>
      </svg>
      <input
        ref={inputRef}
        value={value}
        onChange={handleChange}
        className={s.search}
        type="text"
        placeholder="Поиск пиццы..."
      />
      {value && <svg
      onClick={handleClear}
      className={s.close__icon}
        fill="#000000"
         width="24px"
        height="24px"
        viewBox="0 0 35 35"
        data-name="Layer 2"
        id="b1bec25a-a443-4da7-b443-3916ea7ea246"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M28.814,30.064a1.247,1.247,0,0,1-.884-.367L5.3,7.07A1.249,1.249,0,0,1,7.07,5.3L29.7,27.93a1.251,1.251,0,0,1-.884,2.134Z" />
        <path d="M6.186,30.064A1.251,1.251,0,0,1,5.3,27.93L27.93,5.3A1.25,1.25,0,0,1,29.7,7.07L7.07,29.7A1.247,1.247,0,0,1,6.186,30.064Z" />
      </svg>}
      
    </div>
  );
}
