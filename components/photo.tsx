'use client';
import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

// The placeholder sits under the image so server-rendered photos also work without JS.
export function Photo(props: ImageProps) {
  const [state, setState] = useState<'pending' | 'ready' | 'failed'>('pending');
  return <>
    {state==='pending' && <span className="skeleton" aria-hidden="true"/>}
    {state==='failed'
      ? <span className="missing-photo">{props.alt || 'Фото недоступно'}</span>
      : <Image {...props} alt={props.alt} onLoad={()=>setState('ready')} onError={()=>setState('failed')}/>}
  </>;
}
