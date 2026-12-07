class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const numsSet = new Set(nums)
        console.log(nums.length)
        console.log(numsSet.length)
        return !(nums.length === numsSet.size);
    }
}
