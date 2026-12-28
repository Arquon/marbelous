"use client";
import { Container } from "@/shared/ui";

interface DiffusorErrorProps {
   error: unknown;
   retry: () => void;
}

function DiffusorError({ error, retry }: DiffusorErrorProps) {
   return (
      <Container className="flex items-center grow justify-center flex-col gap-3">
         <h2 className="text-3xl font-medium">Не удалось загрузить товар</h2>
         <p className="text-xl">Попробуйте обновить страницу чуть позже.</p>
         <button type="button" className="cursor-pointer" onClick={() => retry()}>
            Попробовать снова
         </button>
      </Container>
   );
}

export default DiffusorError;
