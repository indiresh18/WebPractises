
import Items from "./Items";
function Wishlist({ wishlist = [] }) {

    return (
        <div className="wishlist">

            <h2>MY WISHLIST</h2>

            {wishlist.length === 0 ? (
                <p>Your wishlist is empty!</p>
            ) : (

                wishlist.map((item, index) => (
                    <div className="wishlist-item" key={index}>
                        
                        <img src={item.image} alt={item.name} />

                        <p>{item.name}</p>

                    </div>
                ))

            )}

        </div>
    );
}

export default Wishlist;
