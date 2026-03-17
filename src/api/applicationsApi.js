export const myApplicationsPromise = async (email, token) => {
  const res = await fetch(
    `http://localhost:3000/applications?email=${email}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
    }
  );

  return res.json();
};
