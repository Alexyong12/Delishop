import "@/app/globals.css";
type ItemProp={
      title?:string;
      className?:string;
      onClick?: ()=> void;
};

export default function Button({title,className,onClick}:ItemProp){
      return(
            <button type="button"
                  onClick={onClick}
                  className={className}
            >
                  {title}
            </button>
      );
};
