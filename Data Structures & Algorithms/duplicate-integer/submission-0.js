class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const counter = {};

        for(let i = 0; i < nums.length; i++){
            let bata = nums[i];
            if(counter[bata] === 1){
                return true
            }else{
                counter[bata] = 1;
            }
        }

        3,5,12,34,44,56,78,89

        return false;
        
        // for(let i = 0; i < nums.length; i++){
        //     for(let j = 0; j < nums.length; j++){
        //         if(nums[i] === nums[j] && i !== j){
        //             return true
        //         }
        //     }
        // }

        // return true
        
        
    }

}
