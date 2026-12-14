
import { useState } from "react";
import Items from "./Items";
import Wishlist from "./wishlist";

import two from "./assets/img2.jpg";
import three from "./assets/img3.jpg";
import one from "./assets/img1.jpg";
import four from "./assets/img4.jpg";
import five from "./assets/img5.jpg";
import six from "./assets/img6.jpg";
import seven from "./assets/img7.jpg";
import eight from "./assets/imhg8.jpg";
import nine from "./assets/img9.jpg";
import ten from "./assets/img10.jpg";

function List() {

    const [wishlist, setWishlist] = useState([]);

    const allItems = [
        { image: one, name: "Bag" },
        { image: two, name: "Suprise box" },
        { image: three, name: "Animal Statue" },
        { image: four, name: "buddha statue" },
        { image: five, name: "Lamp" },
        { image: six, name: "American watch" },
        { image: seven, name: "dolls" },
        { image: eight, name: "shoes" },
        { image: nine, name: "chain" },
        { image: ten, name: "books" },
        {}, {}, {}
    ];

    function addToWishlist(item) {
        setWishlist(prevWishlist => [...prevWishlist, item]);
    }

    return (
        <>
            <div className="list">

                {allItems.map((item, index) => (
                    <Items
                        key={index}
                        image={item.image}
                        name={item.name}
                        addToWishlist={() => addToWishlist(item)}
                    />
                ))}

            </div>

            <Wishlist wishlist={wishlist} />

        </>
    );
}

export default List;
