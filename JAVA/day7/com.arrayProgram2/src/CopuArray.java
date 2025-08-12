import java.util.Arrays;

public class CopuArray {
    public static void main(String[] args) {
        int a[] = {2,3,4,5,6};
        int b[] = new int[a.length];
         b=a;
//        for(int i=0;i<a.length;i++){
//            b[i] = a[i];
//        }
        System.out.println(Arrays.toString(b));
    }
}
