public class FindElement {
    public static void main(String[] args) {
        int []arr = {10,30,20,40};
        int find = 40;
        int index = 0;
        boolean found = false;
        for(int i=0;i<arr.length;i++){
            if(find == arr[i]) {
                found =true;
                index = i;
            }
        }
        if (found){
            System.out.println("Element found at index : "+index);
        }
        else {
            System.out.println("Not found");
        }
    }
}
