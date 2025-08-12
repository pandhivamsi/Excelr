package test;

import java.util.Scanner;

public class TwoDimensonalArray {

	public static void main(String[] args) {
		int [][]arr = new int[3][3];
		
//		arr[0][0] = 10;
//		arr[0][1] = 20;
//		arr[0][2] = 30;
//		
//		arr[1][0] = 40;
//		arr[1][1] = 50;
//		arr[1][2] = 60;
//		
//		arr[2][0] = 70;
//		arr[2][1] = 80;
//		arr[2][2] = 90;
		
//		Scanner sc = new Scanner(System.in);
//		for(int i=0;i<arr.length;i++) {
//			for(int j=0;j<arr[i].length;j++) {
//				arr[i][j] = sc.nextInt();
//			}
//		}
		int value =10;
		
		for(int i=0;i<arr.length;i++) {
			for(int j=0;j<arr[i].length;j++) {
				arr[i][j] = value;
				value += 10;
				System.out.print(arr[i][j] + " ");
			}
			System.out.println();
		}
	}

}
