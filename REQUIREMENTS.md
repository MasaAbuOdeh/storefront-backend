# Database 
Tables and Schema:

**Users

Column	Type	Notes

id	    SERIAL PRIMARY KEY	

firstname	VARCHAR(100) NOT NULL	

lastname	VARCHAR(100) NOT NULL

email	VARCHAR(150) UNIQUE NOT NULL

password_digest	VARCHAR(255) NOT NULL	hashed with bcrypt

**Products

Column	Type	Notes

id	SERIAL PRIMARY KEY	

name VARCHAR(100)  NOT NULL	

price	NUMERIC NOT NULL

category	VARCHAR(50)	

**Orders

Column	Type	Notes

id	SERIAL PRIMARY KEY	

user_id	INT REFERENCES users(id) ON DELETE CASCADE	

status	VARCHAR(20) NOT NULL	"active" or "complete"

**Order_Items

Column	Type	Notes

id	SERIAL PRIMARY KEY	

order_id	INT REFERENCES orders(id) ON DELETE CASCADE

product_id	INT REFERENCES products(id)	ON DELETE CASCADE

quantity	INT NOT NULL	

All tables were created using db-migrate migration.

## API Endpoints
**users

 HTTP | Verb | Endpoint | Description | Token Required 

 POST | `/users` | Create a new user | No |
 GET | `/users` | Get all users | Yes |
 GET | `/users/:id` | Get specific user | Yes |

 **Product 

 HTTP | Verb | Endpoint | Description | Token Required
 GET | `/products` | Get all products | No |
 GET | `/products/:id` | Get single product | No |
 POST | `/products` | Create a product | yes |
 Get | `/products/category/:category` | Get products by category |yes

 ** orders
 HTTP | Verb | Endpoint | Description | Token Required
 GET | `/orders` | Get all orders | Yes |
 GET | `/orders/:id` | Get order by id | yes |
 POST | `/orders` | Create an order | yes |

 ** orderProduct
 HTTP | Verb | Endpoint | Description | Token Required
 GET | `/order-products` | Get all orderProducts   | Yes |
 GET | `/order-products/:orderId` | View products in an order with details (product name , price, ...) | yes |
 POST | `/order-products` | Add product to order | yes |

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

# API Requirements
The company stakeholders want to create an online storefront to showcase their great product ideas. Users need to be able to browse an index of all products, see the specifics of a single product, and add products to an order that they can view in a cart page. You have been tasked with building the API that will support this application, and your coworker is building the frontend.

These are the notes from a meeting with the frontend developer that describe what endpoints the API needs to supply, as well as data shapes the frontend and backend have agreed meet the requirements of the application. 

## API Endpoints
#### Products
- Index 
- Show
- Create [token required]
- [OPTIONAL] Top 5 most popular products 
- [OPTIONAL] Products by category (args: product category)

#### Users
- Index [token required]
- Show [token required]
- Create N[token required]

#### Orders
- Current Order by user (args: user id)[token required]
- [OPTIONAL] Completed Orders by user (args: user id)[token required]

## Data Shapes
#### Product
-  id
- name
- price
- [OPTIONAL] category

#### User
- id
- firstName
- lastName
- password

#### Orders
- id
- id of each product in the order
- quantity of each product in the order
- user_id
- status of order (active or complete)

