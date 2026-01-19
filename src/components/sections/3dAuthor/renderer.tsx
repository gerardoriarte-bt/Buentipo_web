import { useEffect, useState } from 'react';

import ThreeJSImagePoints from './matrixRender';

import { Author, RGBPoint } from '@/interfaces';
import { convertToMatrix } from '@/utils';

interface Props {
  author: Author;
  isInitial?: boolean;
}

export const AuthorRenderer = ({ author, isInitial = false }: Props) => {
  const [authorMatrix, setAuthorMatrix] = useState<RGBPoint[][]>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInitalMatrix = async () => {
      setLoading(true);
      const matrix = await convertToMatrix(author.pic);

      setAuthorMatrix(matrix);
      setLoading(false);
    };

    loadInitalMatrix();

    return () => {};
  }, [author]);

  return (
    <div className='h-screen w-screen overflow-hidden mix-blend-multiply'>
      {authorMatrix ? (
        <ThreeJSImagePoints
          key={author.name}
          points={authorMatrix}
          center={true}
          loading={loading}
          isInitial={isInitial}
        />
      ) : (
        <div className='flex h-full w-full items-end justify-center pb-40 animate__animated animate__fadeIn animate__faster'>
          <div className='loader'></div>
        </div>
      )}
    </div>
  );
};
