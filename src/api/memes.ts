export interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
}

export const getAllMemes = async () => {
  const response = await fetch('/api/get_memes');  // без режима cors
  return response.json();
};