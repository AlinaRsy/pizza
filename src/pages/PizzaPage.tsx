import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function PizzaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pizza, setPizza] = useState(null);
  useEffect(() => {
    (async function fetchPizza() {
      try {
        const { data } = await axios("http://localhost:3000/pizzas/" + id);
        setPizza(data);
      } catch (error) {
        alert("Ошибка при получении пиццы");
        navigate('/')
      }
    })();
  }, []);
  if(!pizza){
    return '...Загрузка'
  }
  return (
    <div className="pizza container">
      <div className="pizza__img">
        <img src="" alt="" />
      </div>
      <div className="pizza__info">
        <h2>{pizza.title}</h2>
        <p>{pizza.price} ₽</p>
      </div>
    </div>
  );
}
