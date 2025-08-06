import ProductCard from "./Card";
import "./Card.css";
import { FaReact, FaNodeJs, FaJsSquare } from "react-icons/fa";
import { SiRedux } from "react-icons/si";

const cardsicone = [
  {
    id: 1,
    title: "React js",
    icon: <FaReact size={100} />,
  },
  {
    id: 2,
    title: "Node js",
    icon: <FaNodeJs size={100} />,
  },
  {
    id: 1,
    title: "Redux js",
    icon: <SiRedux size={100} />,
  },
  {
    id: 1,
    title: "Java script",
    icon: <FaJsSquare size={100} />,
  },
];

function Cards() {
  return (
    <>
      <div className="cards">
        {cardsicone.map((product) => (
          <ProductCard  key={product.id} {...product} />
        ))}
      </div>
    </>
  );
}
export default Cards;
