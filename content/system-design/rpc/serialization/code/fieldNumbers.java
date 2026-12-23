// Version 1 of the schema, still used by old clients:
//   message Post { string text = 1; int32 likes = 2; }
//
// Version 2: "likes" removed, number 2 reused for something else
//   message Post { string text = 1; int32 shares = 2; }   // WRONG
//
// An old client sends likes = 10 as  10 0a  (field 2, varint 10).
// The new server reads field 2 as shares: the post now has 10 shares.
// No error anywhere: the bytes only carry the number, never the name.
Post post = Post.parseFrom(bytesFromOldClient);
post.getShares();   // 10, but the client meant 10 likes

// Version 2, done right: retire the number and the name for good
//   message Post {
//     reserved 2;
//     reserved "likes";
//     string text = 1;
//     int32 shares = 3;
//   }
