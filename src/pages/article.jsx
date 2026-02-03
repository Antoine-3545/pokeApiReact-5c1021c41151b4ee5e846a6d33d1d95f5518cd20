import { useParams } from "react-router-dom";

export default function Article() {
  let params = useParams();
  return <h1>Page article - ID : {params.idArticle} </h1>;
}