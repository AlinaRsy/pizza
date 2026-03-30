type Props = {
  activeIndex: number
  setActiveIndex: (index:number)=>void
}
export default function Categories({activeIndex,setActiveIndex}:Props) {
  const categories = [
    "Все",
    "Мясные",
    "Вегетарианская",
    "Гриль",
    "Острые",
    "Закрытые",
  ];
  return (
    <div className="categories">
      <ul>
        {categories.map((category, index) => (
          <li key={index} onClick={()=>setActiveIndex(index)} className={activeIndex===index?'active' : ''}>{category}</li>
        ))}
      </ul>
    </div>
  );
}
