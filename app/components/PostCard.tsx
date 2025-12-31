 import { title } from "process";
import { PostRespone } from "../lib/posts";

export default function PostCard(props: PostRespone) {
  // Use default values with destructuring
  const {
    userId = 0,
    id = 0,
    title = "Default Title",
    body = "Default Description"
  } = props;

  return (
    <div>
      <h2>Title: {title}</h2>
      <p>{body}</p>
    </div>
    
  );
}
