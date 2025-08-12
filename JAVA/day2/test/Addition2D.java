package test;

public class Addition2D {

	public static void main(String[] args) {
		int [][]arr = {{10,20},{30,40}};
		int [][]arr1 = {{10,20},{30,40}};
		
		System.out.println("================Addition=========================");
		for(int i=0;i<arr.length;i++) {
			for(int j=0;j<arr[i].length;j++) {
				System.out.print(arr[i][j] + arr1[i][j] +" ");
			}
			System.out.println();
		}
		System.out.println("=================Substraction=========================");
		for(int i=0;i<arr.length;i++) {
			for(int j=0;j<arr[i].length;j++) {
				System.out.print(arr[i][j] - arr1[i][j] +" ");
			}
			System.out.println();
		
	}
		System.out.println("==================Multiplication=======================");
		for(int i=0;i<arr.length;i++) {
			for(int j=0;j<arr[i].length;j++) {
				System.out.print(arr[i][j] * arr1[i][j] +" ");
			}
			System.out.println();
		
	}
	}
}
