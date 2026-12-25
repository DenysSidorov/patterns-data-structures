
// every step find direction (left/right)
// when we meet the null - it's place for insertion
var insertIntoBST = function (root, val) {
    if (root === null) return new TreeNode(val);
    function insertNode(n, v) {
        if (v > n.val) {
            if (n.right !== null){
                insertNode(n.right, v); // n.right =
            } else {
                n.right = new TreeNode(v);
            }
        } else if (v < n.val) {
            if (n.left !== null) {
                insertNode(n.left, v); // n.left =
            } else{
                n.left = new TreeNode(v);
            }
        }
    }
    insertNode(root, val)
    return root;
};
