export const WISHLIST_QUERY = `
  query GetUserWishlist($userId: ID!) {
    user(id: $userId) {
      wishlist {
        items {
          product {
            id
            title
            featuredImage { url }
            priceRange {
              minVariantPrice { amount currencyCode }
            }
            variants(first: 1) {
              edges {
                node { id title price { amount currencyCode } }
              }
            }
            shop { id name }
          }
        }
      }
    }
  }
`