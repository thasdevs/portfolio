const statusElement = document.getElementById("status");
const userList = document.getElementById("user-list");
const reloadButton = document.getElementById("reload-users");

async function loadUsers() {
  statusElement.textContent = "กำลังโหลด...";
  userList.replaceChildren();
  reloadButton.disabled = true;

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();

    if (!Array.isArray(users) || users.length < 5) {
      throw new Error("Expected at least 5 users.");
    }

    users.forEach((user) => {
      const card = document.createElement("article");
      card.classList.add("card");

      const name = document.createElement("h3");
      name.textContent = user.name;

      const emailText = document.createElement("p");
      emailText.textContent = `อีเมล: ${user.email}`;

      const city = document.createElement("p");
      city.textContent =
        `เมือง: ${user.address?.city ?? "ไม่ระบุ"}`;

      const company = document.createElement("p");
      company.textContent =
        `บริษัท: ${user.company?.name ?? "ไม่ระบุ"}`;

      card.addEventListener("mouseover", () => {
        card.classList.add("highlight");
      });

      card.addEventListener("mouseout", (event) => {
        if (!card.contains(event.relatedTarget)) {
          card.classList.remove("highlight");
        }
      });

      card.append(name, emailText, city, company);
      userList.append(card);
    });

    statusElement.textContent = `พบ ${users.length} คน`;
  } catch (error) {
    userList.replaceChildren();

    statusElement.textContent =
      "โหลดข้อมูลไม่สำเร็จ ลองใหม่อีกครั้ง";

    console.error("Unable to load sample members:", error);
  } finally {
    reloadButton.disabled = false;
  }
}

reloadButton.addEventListener("click", loadUsers);

loadUsers();