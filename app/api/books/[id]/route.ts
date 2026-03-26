import books from "@/app/api/db";

export async function PUT(
  request: Request,
  context: { params: { id: string } }
) {
  const id = +context.params.id;
  const updatedBook = await request.json();

  const index = books.findIndex((b) => b.id === id);
  if (index !== -1) {
    books[index] = updatedBook;
  }

  return Response.json(books);
}
