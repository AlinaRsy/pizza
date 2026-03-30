import s from "./NotFoundBlock.module.scss"
export default function NotFoundBlock() {
  return (
    <div className={s.notfound}>
      <span>😕</span> <h1>Ничего не найдено</h1>{" "}
      <p>К сожалению такая станица отсутствтует на сайте</p>
    </div>
  );
}
