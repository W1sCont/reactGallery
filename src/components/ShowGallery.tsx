import React from "react";
import type { Gallery } from "../types";
interface ShowGalleryProps {
  data: Gallery[];
}

export const ShowGallery: React.FC<ShowGalleryProps> = ({data}) => {
    return (
        <ul>
            {data.map(({author,title, year ,description, imageUrl}) => (
                <li key={title}>
                    <h3>{author}: {title}</h3>
                    <p>{year}</p>
                    <img src={imageUrl} alt="img" />
                    <span>{description}</span>
                </li>
            ))}
        </ul>
    );
}