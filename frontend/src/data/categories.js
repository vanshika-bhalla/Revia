import {
    FaBook,
    FaLaptop,
    FaCalculator,
    FaChair,
    FaBox
} from 'react-icons/fa';

export const categories = [
    { id: "11", icon: FaBook,       name: "Books",       value: "Books" },
    { id: "12", icon: FaLaptop,     name: "Electronics", value: "Electronics" },
    { id: "13", icon: FaCalculator, name: "Calculators", value: "Calculators" },
    { id: "14", icon: FaChair,      name: "Furniture",   value: "Furniture" },
    { id: "15", icon: FaBox,        name: "Hostel",      value: "Hostel Items" },
];

export const filterCategories = [
    "Books", "Electronics", "Calculators", "Furniture",
    "Hostel Items", "Stationery", "Others",
];