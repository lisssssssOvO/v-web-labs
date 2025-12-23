import { useContext } from "react";
import { LikedContext } from "./liked.context";

export const useLiked = () => useContext(LikedContext);
