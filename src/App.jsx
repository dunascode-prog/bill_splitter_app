import { useState } from "react";
import "./App.css";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [openAdd, setOpenAdd] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleDisplayForm() {
    setOpenAdd((val) => !val);
  }
  function handleAddFriend(newFriend) {
    setFriends((friends) => [...friends, newFriend]);
  }
  function handleSelectedFriend(friend) {
    setSelectedFriend(friend);
  }
  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          handleSelected={handleSelectedFriend}
          selectedFriend={selectedFriend}
        />
        {openAdd && <FormAddFriend onAddFriends={handleAddFriend} />}
        <Button onClick={handleDisplayForm}>
          {openAdd ? <p>close</p> : <p>Add Friend</p>}
        </Button>
      </div>
      {selectedFriend && <FormSplitBill selectedFriend={selectedFriend} />}
    </div>
  );
}

function FriendsList({ friends, handleSelected, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          imlink={friend.image}
          name={friend.name}
          balance={friend.balance}
          id={friend.id}
          handleSelected={handleSelected}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ name, imlink, balance, id, handleSelected, selectedFriend }) {
  const friend = { name, imlink, balance, id };
  let isSelected = selectedFriend && selectedFriend.id == friend.id;

  function onClick1() {
    handleSelected(friend);
  }
  function onClick2() {
    handleSelected();
  }
  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={imlink} alt={name} />
      <h3>{name}</h3>
      {balance > 0 ? (
        <p className="green">
          you owe {name} ${balance}
        </p>
      ) : balance < 0 ? (
        <p className="red">
          you are owed {name} ${Math.abs(balance)}
        </p>
      ) : (
        <p className="gray">you are even with {name}</p>
      )}
      {isSelected ? (
        <Button onClick={onClick2}>close</Button>
      ) : (
        <Button onClick={onClick1}>select</Button>
      )}
    </li>
  );
}

function FormAddFriend({ onAddFriends }) {
  const [friendName, setFriendName] = useState("");
  const [friendImg, setFriendImg] = useState("https://i.pravatar.cc/48");

  function handleNameChange(e) {
    setFriendName(e.target.value);
  }
  function handleImgChange(e) {
    setFriendImg(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();
    const id = crypto.randomUUID();
    if (!friendName || !friendImg) return;

    const newFriend = {
      id,
      name: friendName,
      image: `${friendImg}`,
      balance: 0,
    };
    onAddFriends(newFriend);
    setFriendName("");
    setFriendImg("https://i.pravatar.cc/48");
  }
  return (
    <form name="form1" className="form-add-friend">
      <label> friends Name:</label>
      <input type="text" value={friendName} onChange={handleNameChange} />
      <label> image URL</label>
      <input type="text" value={friendImg} onChange={handleImgChange} />
      <Button onClick={handleSubmit}>Add</Button>
    </form>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

function FormSplitBill({ selectedFriend }) {
  return (
    <form className="form-split-bill">
      <h2>SPLIT A BILL WITH {selectedFriend.name}</h2>
      <label>Bill Value</label>
      <input type="text" />
      <label>Your Expense</label>
      <input type="text" />
      <label>X's Expense</label>
      <input type="text" disabled />
      <label>Who is paying the bill?</label>
      <select>
        <option value="you">You</option>
        <option value="X">X</option>
      </select>
    </form>
  );
}

export default App;
