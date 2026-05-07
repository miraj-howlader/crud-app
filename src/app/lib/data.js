export const getUsers = async () => {
  const response = await fetch('http://localhost:8000/users');
  const data = await response.json();
  return data;
};


export const getUserById = async (useId)=>{
    const res = await fetch(`http://localhost:8000/users/${useId}`)
    const data = await res.json()
    return data
}