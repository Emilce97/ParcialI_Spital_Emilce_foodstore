import type { IUser } from "../../../types/IUser";
import type { Rol } from "../../../types/Rol";

const form = document.getElementById("form") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const selectRol = document.getElementById("rol") as HTMLSelectElement;

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
  const valueEmail = inputEmail.value;
  const valueRol = selectRol.value as Rol;

  const user: IUser = {
    email: valueEmail,
    role: valueRol,
    loggedIn: true,
  };

  localStorage.setItem("userData", JSON.stringify(user));

  if (valueRol === "admin") {
    window.location.href = "../../admin/home/home.html";
  } else if (valueRol === "client") {
   window.location.href = "../../store/home/home.html";
  } else {
    alert("Por favor seleccioná un rol");
  }
});