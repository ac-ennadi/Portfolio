"use client";

import { useState } from "react";
import Image from "next/image";
import type {VisualType} from "@/data/portfolioData";
const content:Record<VisualType,{title:string;note:string}>={synccut:{title:"SyncCut",note:"A review workspace for video teams"},cub3d:{title:"Cub3D",note:"A small raycasting engine in C"},minishell:{title:"Minishell",note:"A Unix shell built from scratch"},rowatch:{title:"ROWATCH",note:"Project tracking for Roblox Studio"},curio:{title:"C.U.R.I.O.",note:"An interactive tour of NASA hardware"},reels:{title:"Commercial work",note:"Selected edits and visual direction"}};
const images:Partial<Record<VisualType,string>>={synccut:"/images/projects/synccut.png",cub3d:"/images/projects/cub3d.png",minishell:"/images/projects/minishell.png"};
export default function ProjectThumbnail({type}:{type:VisualType}){
  const v=content[type];
  const image=images[type];
  const [imageFailed,setImageFailed]=useState(false);
  const showImage=Boolean(image&&!imageFailed);

  return <div className={`thumb thumb-${type}${showImage?" has-image":""}`} aria-hidden="true">
    {showImage&&image
      ? <Image src={image} alt="" fill sizes="(max-width: 760px) 90vw, (max-width: 1000px) 44vw, 28vw" onError={()=>setImageFailed(true)}/>
      : <><span className="thumb-project-name">{v.title}</span><span className="thumb-project-note">{v.note}</span></>}
  </div>
}
