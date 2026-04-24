import type { ApiErrorType } from "../types";

interface ErrorCardProp {
  errorDetail: ApiErrorType;
  retry?: React.MouseEventHandler<HTMLButtonElement>;
}
const CustomErrorCard = ({ errorDetail, retry }: ErrorCardProp) => {
  return (
    <div
      className="error-card"
      style={{ border: "1px solid red", padding: "1rem", color: "red" }}
    >
      <h2>{errorDetail.title}</h2>
      <p>{errorDetail.message}</p>
      {retry != null ? <button onClick={retry!}> Retry</button> : null}
    </div>
  );
};

export default CustomErrorCard;
