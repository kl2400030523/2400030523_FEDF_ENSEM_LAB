import React from "react";

// ---------------- Reusable Components ---------------- //

export const Button = ({ label, color = "text-white", bg = "bg-blue-600", className = "" }) => (
  <button className={`px-4 py-2 rounded ${color} ${bg} ${className}`}>{label}</button>
);

export const Input = ({ placeholder, border = "border-gray-400", className = "" }) => (
  <input
    placeholder={placeholder}
    className={`border ${border} px-3 py-2 rounded w-full ${className}`}
  />
);

export const Card = ({ title, content, textColor = "text-black", className = "" }) => (
  <div className={`p-4 shadow rounded bg-white ${textColor} ${className}`}>
    <h2 className="text-xl font-semibold mb-2">{title}</h2>
    <p>{content}</p>
  </div>
);

// ---------------- Page 1 ---------------- //
export const HomePage = () => (
  <div className="p-6 space-y-4">
    <h1 className="text-2xl font-bold">Home Page</h1>

    <Card
      title="Welcome"
      content="This is a reusable card with default black text."
    />

    <Button
      label="Click Me"
      bg="bg-green-600"
      color="text-white"
    />

    <Input placeholder="Enter your name" />
  </div>
);

// ---------------- Page 2 ---------------- //
export const ProfilePage = () => (
  <div className="p-6 space-y-4">
    <h1 className="text-2xl font-bold">Profile Page</h1>

    <Card
      title="User Info"
      content="This card uses custom text color (blue)."
      textColor="text-blue-600"
    />

    <Button
      label="Update Profile"
      bg="bg-purple-600"
      color="text-yellow-300"
      className="font-bold"
    />

    <Input
      placeholder="Update username"
      border="border-purple-500"
    />
  </div>
);

// ---------------- Main App ---------------- //
export default function App() {
  return (
    <div className="space-y-10 p-6">
      <HomePage />
      <ProfilePage />
    </div>
  );
}
