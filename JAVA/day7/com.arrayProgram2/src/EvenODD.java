import java.util.Arrays;
import java.util.stream.IntStream;

public class EvenODD {
    public static void main(String[] args) {
        int a[] = {1,2,3,4,5,6,7,8};
        int ecount = 0;
        int ocount = a.length-1;
        int store[] = new int[a.length];
        for(int i=0;i<a.length;i++){
            if(a[i]%2==0){
                store[ecount]=a[i];
                ecount++;
            }
            else{
                store[ocount] =a[i];
                ocount--;
            }
        }
        System.out.println(Arrays.toString(store));
    }
}
