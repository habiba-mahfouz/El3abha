export default function Button({ title, image, imageClass = "", onClick, others = "", ...props }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-[8px] ${others}`}
      {...props}
    >
      {image && <img src={image} alt="" className={imageClass} />}
      {title}
    </button>
  );
}

